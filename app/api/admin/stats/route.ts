import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/services/db";
import { loadTenants } from "@/app/lib/middleware/tenant";
import User from "@/models/User";
import Note from "@/models/Note";

export async function GET(req: Request) {
  const adminSecret = req.headers.get("x-admin-secret-key");
  if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectToDatabase();
  const tenants = loadTenants();

  const stats = await Promise.all(
    tenants.map(async (t) => {
      const users = await User.countDocuments({ tenantId: t.id });
      const notes = await Note.countDocuments({ tenantId: t.id });
      return { tenantId: t.id, tenantName: t.name, users, notes };
    })
  );

  return NextResponse.json({ stats });
}
