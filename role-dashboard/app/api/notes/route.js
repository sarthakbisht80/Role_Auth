import { connectDB } from "@/lib/db";
import Note from "@/models/Note";

/**
 * CREATE NOTE (User only)
 */
export async function POST(req) {
  await connectDB();

  const userId = req.headers.get("user-id");

  const { title, content } = await req.json();

  const note = await Note.create({
    title,
    content,
    userId,
  });

  return Response.json(note);
}

/**
 * GET NOTES (only own)
 */
export async function GET(req) {
  await connectDB();

  const userId = req.headers.get("user-id");

  const notes = await Note.find({ userId });

  return Response.json(notes);
}