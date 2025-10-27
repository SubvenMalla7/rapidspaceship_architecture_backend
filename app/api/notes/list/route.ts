import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/services/db";
import { verifyAccessToken } from "@/app/lib/services/jwt";
import Note from "@/models/Note";

export async function GET(req: Request) {
  const authHeader = req.headers.get("Authorization") || "";

  if (!authHeader.startsWith("Bearer "))
    return NextResponse.json({ error: "Missing token" }, { status: 401 });
  const token = authHeader.split(" ")[1];

  let payload: any;
  try {
    payload = verifyAccessToken(token);
  } catch (err) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  await connectToDatabase();
  const notes = await Note.find({
    userId: payload.userId,
    tenantId: payload.tenantId,
  }).sort({ createdAt: -1 });
  return NextResponse.json({ notes });
}
