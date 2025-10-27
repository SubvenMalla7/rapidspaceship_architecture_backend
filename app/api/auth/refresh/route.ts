import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/services/db";
import User from "@/models/User";
import {
  verifyRefreshToken,
  signAccessToken,
  signRefreshToken,
} from "@/app/lib/services/jwt";

export async function POST(req: Request) {
  const { refreshToken } = await req.json();
  if (!refreshToken)
    return NextResponse.json(
      { error: "Missing refreshToken" },
      { status: 400 }
    );

  await connectToDatabase();

  try {
    const payload = verifyRefreshToken(refreshToken) as any; // { userId, tenantId }
    const user = await User.findById(payload.userId);
    if (!user || user.refreshToken !== refreshToken)
      return NextResponse.json(
        { error: "Invalid refresh token" },
        { status: 401 }
      );

    // Issue new access token (rotate refresh token for better security)
    const newAccessToken = signAccessToken({
      userId: user._id.toString(),
      email: user.email,
      tenantId: user.tenantId,
    });
    const newRefreshToken = signRefreshToken({
      userId: user._id.toString(),
      tenantId: user.tenantId,
    });

    user.refreshToken = newRefreshToken;
    await user.save();

    return NextResponse.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid or expired refresh token" },
      { status: 401 }
    );
  }
}
