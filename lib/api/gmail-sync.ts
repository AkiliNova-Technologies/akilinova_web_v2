import { google } from "googleapis";
import { getOAuth2Client } from "../auth/google-oauth";
import { prisma } from "@/lib/prisma";
import { MessageStatus, MessageDirection } from "@prisma/client";

export async function syncGmailMessages(userId: string) {
  const tokenData = await prisma.googleToken.findUnique({ where: { userId } });
  if (!tokenData) return;

  const oauth2Client = getOAuth2Client();
  oauth2Client.setCredentials({
    access_token: tokenData.accessToken,
    refresh_token: tokenData.refreshToken,
    expiry_date: tokenData.expiresAt.getTime(),
  });

  const gmail = google.gmail({ version: "v1", auth: oauth2Client });
  
  const response = await gmail.users.messages.list({
    userId: "me",
    q: "label:INBOX is:unread newer_than:2d", 
    maxResults: 5,
  });

  const messages = response.data.messages || [];
  if (messages.length === 0) return;

  Promise.allSettled(
    messages.map(async (msgSummary) => {
      if (!msgSummary.id) return;

      const existingMessage = await prisma.crmMessage.findFirst({
        where: { 
          metadata: { 
            path: ["gmailId"], 
            equals: msgSummary.id 
          } 
        },
        select: { id: true }
      });

      if (existingMessage) return;

      const detail = await gmail.users.messages.get({ userId: "me", id: msgSummary.id });
      const payload = detail.data.payload;
      const headers = payload?.headers || [];

      const subject = headers.find(h => h.name?.toLowerCase() === "subject")?.value || "No Subject";
      const fromRaw = headers.find(h => h.name?.toLowerCase() === "from")?.value || "";
      
      const emailMatch = fromRaw.match(/<([^>]+)>/);
      const senderEmail = emailMatch ? emailMatch[1] : fromRaw;
      const senderName = fromRaw.replace(/<[^>]+>/, "").trim() || senderEmail;

      let bodyText = "";
let bodyHtml = "";

if (payload?.body?.data) {
  const decoded = Buffer.from(payload.body.data, "base64").toString("utf-8");
  if (payload.mimeType === "text/html") bodyHtml = decoded;
  else bodyText = decoded;
} else if (payload?.parts) {
  const textPart = payload.parts.find(p => p.mimeType === "text/plain");
  const htmlPart = payload.parts.find(p => p.mimeType === "text/html");
  
  if (textPart?.body?.data) {
    bodyText = Buffer.from(textPart.body.data, "base64").toString("utf-8");
  }
  if (htmlPart?.body?.data) {
    bodyHtml = Buffer.from(htmlPart.body.data, "base64").toString("utf-8");
  }
}

if (!bodyHtml && bodyText) {
  bodyHtml = bodyText.replace(/\n/g, "<br />"); 
}

      const [associatedLead, associatedClient] = await Promise.all([
        prisma.lead.findFirst({ where: { email: senderEmail }, select: { id: true } }),
        prisma.client.findFirst({ where: { email: senderEmail }, select: { id: true } })
      ]);

      await prisma.crmMessage.create({
        data: {
          subject,
          message: bodyText || "[HTML Content Only]",
          htmlMessage: bodyHtml || "[Plain Text Content Only]",
          status: MessageStatus.UNREAD,
          direction: MessageDirection.INBOUND,
          senderName,
          senderEmail,
          leadId: associatedLead?.id || null,
          clientId: associatedClient?.id || null,
          assignedToId: userId,
          metadata: { gmailId: msgSummary.id }
        },
      });
    })
  ).then(() => {
    prisma.googleToken.update({
      where: { userId },
      data: { lastSyncedAt: new Date() },
    }).catch(err => console.error("Failed to update token sync timestamp:", err));
  });
}