import { NextRequest, NextResponse } from "next/server";
import { getOAuth2Client } from "@/lib/auth/google-oauth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const userId = searchParams.get("state");

  if (!code || !userId) {
    console.error("Missing critical OAuth parameters:", { code: !!code, userId: !!userId });
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/admin/dashboard/settings/integrations?error=invalid_params`);
  }

  try {
    const oauth2Client = getOAuth2Client();
    
    const { tokens } = await oauth2Client.getToken(code);

    if (!tokens.access_token) {
      return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/admin/dashboard/settings/integrations?error=no_access_token`);
    }

    const expiresAt = tokens.expiry_date 
      ? new Date(tokens.expiry_date) 
      : new Date(new Date().getTime() + 3600 * 1000);

    const existingToken = await prisma.googleToken.findUnique({
      where: { userId }
    });


    const refreshTokenToSave = tokens.refresh_token || existingToken?.refreshToken;

    if (!refreshTokenToSave) {
      return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/admin/dashboard/settings/integrations?error=missing_refresh_token`);
    }

    await prisma.googleToken.upsert({
      where: { userId },
      update: {
        accessToken: tokens.access_token,
        refreshToken: refreshTokenToSave,
        expiresAt,
        scope: tokens.scope || undefined,
      },
      create: {
        userId,
        accessToken: tokens.access_token,
        refreshToken: refreshTokenToSave,
        expiresAt,
        scope: tokens.scope || undefined,
      },
    });

    
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/admin/dashboard/settings/integrations?success=true`);
  } catch (error) {
    console.error("OAuth Exchange Error Details:", error);
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/admin/dashboard/settings/integrations?error=oauth_exchange_failed`);
  }
}