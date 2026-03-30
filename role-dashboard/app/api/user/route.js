import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  await connectDB();

  const role = req.headers.get("user-role");
  const userId = req.headers.get("user-id");

  const { name, email, phone, password } = await req.json();

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    phone,
    password: hashedPassword,
    role: "USER",
    createdBy: role === "ADMIN" ? userId : null,
  });

  return Response.json(user);
}


export async function GET(req) {
  await connectDB();

  const role = req.headers.get("user-role");
  const userId = req.headers.get("user-id");

  let users;

  if (role === "SUPER_ADMIN") {
    users = await User.find({ role: "USER" });
  } else if (role === "ADMIN") {
    users = await User.find({ role: "USER", createdBy: userId });
  } else {
    return Response.json({ error: "Access denied" }, { status: 403 });
  }

  return Response.json(users);
}


export async function PUT(req) {
  await connectDB();

  const role = req.headers.get("user-role");
  const userId = req.headers.get("user-id");

  const { id, name, phone } = await req.json();

  const user = await User.findById(id);

  // Ownership check
  if (role === "ADMIN" && user.createdBy.toString() !== userId) {
    return Response.json({ error: "Not allowed" }, { status: 403 });
  }

  const updated = await User.findByIdAndUpdate(
    id,
    { name, phone },
    { new: true }
  );

  return Response.json(updated);
}


export async function DELETE(req) {
  await connectDB();

  const role = req.headers.get("user-role");
  const userId = req.headers.get("user-id");

  const { id } = await req.json();

  const user = await User.findById(id);

  if (role === "ADMIN" && user.createdBy.toString() !== userId) {
    return Response.json({ error: "Not allowed" }, { status: 403 });
  }

  await User.findByIdAndDelete(id);

  return Response.json({ message: "User deleted" });
}