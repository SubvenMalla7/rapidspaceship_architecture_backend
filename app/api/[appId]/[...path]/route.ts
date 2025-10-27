import { NextResponse } from "next/server";
import { validateTenantId } from "@/app/lib/middleware/tenant";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ appId: string; path?: string[] }> }
) {
  const { appId, path } = await params;
  const tenant = validateTenantId(appId);
  if (!tenant)
    return NextResponse.json({ error: "Unknown tenant" }, { status: 404 });

  return NextResponse.json({
    message: `This route belongs to ${tenant.name}`,
    params: { appId, path },
  });
}
