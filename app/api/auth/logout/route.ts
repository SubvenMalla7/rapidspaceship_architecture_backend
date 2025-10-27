import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/services/db";
import User from "@/models/User";
import { verifyAccessToken } from "@/app/lib/services/jwt";

export async function POST(req: Request) {
  const { accessToken } = await req.json();
  if (!accessToken)
    return NextResponse.json({ error: "Missing accessToken" }, { status: 400 });

  let payload: any;
  try {
    payload = verifyAccessToken(accessToken);
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid or expired access token" },
      { status: 401 }
    );
  }

  await connectToDatabase();

  const user = await User.findById(payload.userId);
  if (!user)
    return NextResponse.json({ error: "User not found" }, { status: 404 });

  // Invalidate the refresh token
  user.refreshToken = null;
  await user.save();

  return NextResponse.json({ message: "Logged out successfully" });
}
