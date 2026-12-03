import { NextResponse } from "next/server";
import { getOAuth2Client, GMAIL_SCOPES } from "@/lib/auth/google-oauth";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";

export async function GET() {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const oauth2Client = getOAuth2Client();
    
    const authUrl = oauth2Client.generateAuthUrl({
      access_type: "offline",
      scope: GMAIL_SCOPES,
      prompt: "consent",
      state: admin.id,
    });

    return NextResponse.redirect(authUrl);
  } catch (error) {
    return NextResponse.json({ error: "Failed to initiate OAuth flow" }, { status: 500 });
  }
}