import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/services/db";
import { verifyAccessToken } from "@/app/lib/services/jwt";
import Note from "@/models/Note";

export async function POST(req: Request) {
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

  const { title, content } = await req.json();
  if (!title)
    return NextResponse.json({ error: "Missing title" }, { status: 400 });

  await connectToDatabase();
  const note = await Note.create({
    userId: payload.userId,
    tenantId: payload.tenantId,
    title,
    content,
  });
  return NextResponse.json({ message: "Note created", note });
}
