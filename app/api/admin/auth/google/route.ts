import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

import { prisma } from "@/lib/prisma";
import { firebaseAdminAuth } from "@/lib/firebase-admin";

import { ActivityLogAction } from "@prisma/client";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";

export async function POST(request: Request) {
  try {
    const { idToken } = await request.json();

    if (!idToken) {
      return NextResponse.json(
        { message: "Google token is required" },
        { status: 400 },
      );
    }

    const decodedToken = await firebaseAdminAuth.verifyIdToken(idToken);

    const email = decodedToken.email;
    const firebaseUid = decodedToken.uid;

    if (!email) {
      return NextResponse.json(
        { message: "Google account email not found" },
        { status: 400 },
      );
    }

    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { firebaseUid }],
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: "This Google account is not authorized for admin access" },
        { status: 403 },
      );
    }

    if (user.status !== "ACTIVE") {
      return NextResponse.json(
        { message: "Your account is not active" },
        { status: 403 },
      );
    }

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        firebaseUid,
        provider: "GOOGLE",
        emailVerified: decodedToken.email_verified ?? true,
        avatar: decodedToken.picture ?? user.avatar,
        lastLoginAt: new Date(),
      },
    });

    const token = jwt.sign(
      {
        userId: updatedUser.id,
        email: updatedUser.email,
        role: updatedUser.role,
      },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" },
    );

    const cookieStore = await cookies();

    cookieStore.set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    const admin = await getCurrentAdmin();

    await createActivityLog({
      userId: admin?.id,
      action: ActivityLogAction.LOGIN,
      module: "auth",
      entityType: "ADMIN",
      entityId: admin?.id,
      description: `Admin ${admin?.email} logged in.`,
      metadata: {
        email: admin?.email,
      },
    });

    return NextResponse.json({
      message: "Google login successful",
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      },
    });
  } catch (error) {
    console.error("Google auth error:", error);

    return NextResponse.json(
      { message: "Google login failed" },
      { status: 500 },
    );
  }
}
