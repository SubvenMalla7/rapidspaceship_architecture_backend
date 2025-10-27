import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/app/lib/services/db";
import User from "@/models/User";
import { loadTenants } from "@/app/lib/middleware/tenant";
import { validateEmail, validatePassword } from "@/app/lib/validations/auth";

// Function to handle POST request for user registration
export async function POST(req: Request) {
  const body = await req.json();
  const { email, password, name, tenantId } = body;
  if (!email || !password || !name || !tenantId)
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  // Validate email & password
  if (!validateEmail(email))
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });

  // Validate password strength
  const passwordValidation = validatePassword(password);
  if (passwordValidation) {
    return NextResponse.json({ error: passwordValidation }, { status: 400 });
  }

  // validate tenant
  const tenants = loadTenants();
  if (!tenants.some((t) => t.id === tenantId))
    return NextResponse.json({ error: "Invalid tenantId" }, { status: 400 });

  await connectToDatabase();
  const existing = await User.findOne({ email });
  if (existing)
    return NextResponse.json({ error: "User already exists" }, { status: 409 });

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);
  const user = await User.create({ email, passwordHash, name, tenantId });

  return NextResponse.json({
    message: "Registered successfully",
    userId: user._id,
  });
}
