import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/app/lib/services/db";
import User from "@/models/User";
import { signAccessToken, signRefreshToken } from "@/app/lib/services/jwt";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  if (!email || !password)
    return NextResponse.json({ error: "Missing credentials" }, { status: 400 });

  await connectToDatabase();
  const user = await User.findOne({ email });
  if (!user)
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok)
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  const accessToken = signAccessToken({
    userId: user._id.toString(),
    email: user.email,
    tenantId: user.tenantId,
  });
  const refreshToken = signRefreshToken({
    userId: user._id.toString(),
    tenantId: user.tenantId,
  });

  // store refresh token on user document for simple revocation
  user.refreshToken = refreshToken;
  await user.save();

  return NextResponse.json({ accessToken, refreshToken });
}
