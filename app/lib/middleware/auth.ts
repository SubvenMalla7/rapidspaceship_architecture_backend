import { NextRequest } from "next/server";
import { verifyAccessToken } from "../services/jwt";

export function requireAuth(req: NextRequest) {
  const authHeader = req.headers.get("authorization") || "";
  if (!authHeader.startsWith("Bearer "))
    throw new Error("Missing bearer token");
  const token = authHeader.split(" ")[1];
  try {
    const payload = verifyAccessToken(token) as any;
    return payload;
  } catch (err) {
    throw new Error("Invalid or expired access token");
  }
}
