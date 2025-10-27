import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/services/db";
import { verifyAccessToken } from "@/app/lib/services/jwt";
import Note from "@/models/Note";

export async function POST(req: Request) {
  const authHeader = req.headers.get("Authorization") || "";
  if (!authHeader.startsWith("Bearer "))
    return NextResponse.json({ error: "Missing token" }, { status: 401 });
  const token = authHeader.split(" ")[1];

  const { noteId } = await req.json();
  if (!noteId)
    return NextResponse.json({ error: "Missing noteId" }, { status: 400 });

  let payload: any;
  try {
    payload = verifyAccessToken(token);
  } catch (err) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  await connectToDatabase();
  const note = await Note.findOne({
    _id: noteId,
    userId: payload.userId,
    tenantId: payload.tenantId,
  });
  if (!note)
    return NextResponse.json({ error: "Note not found" }, { status: 404 });

  await note.deleteOne();
  return NextResponse.json({ message: "Note deleted" });
}
