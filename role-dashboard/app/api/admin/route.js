import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";


export async function POST(req) {
  await connectDB();

  const role = req.headers.get("user-role");

  if (role !== "SUPER_ADMIN") {
    return Response.json({ error: "Access denied" }, { status: 403 });
  }

  const { name, email, phone, password } = await req.json();

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await User.create({
    name,
    email,
    phone,
    password: hashedPassword,
    role: "ADMIN",
  });

  return Response.json(admin);
}


export async function GET(req) {
  await connectDB();

  const role = req.headers.get("user-role");

  if (role !== "SUPER_ADMIN") {
    return Response.json({ error: "Access denied" }, { status: 403 });
  }

  const admins = await User.find({ role: "ADMIN" });

  return Response.json(admins);
}


export async function PUT(req) {
  await connectDB();

  const role = req.headers.get("user-role");

  if (role !== "SUPER_ADMIN") {
    return Response.json({ error: "Access denied" }, { status: 403 });
  }

  const { id, name, phone } = await req.json();

  const updated = await User.findByIdAndUpdate(
    id,
    { name, phone },
    { new: true }
  );

  return Response.json(updated);
}

/**
 * DELETE ADMIN
 */
export async function DELETE(req) {
  await connectDB();

  const role = req.headers.get("user-role");

  if (role !== "SUPER_ADMIN") {
    return Response.json({ error: "Access denied" }, { status: 403 });
  }

  const { id } = await req.json();

  await User.findByIdAndDelete(id);

  return Response.json({ message: "Admin deleted" });
}