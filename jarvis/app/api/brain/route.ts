import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { message } = await req.json();

  // SIMPLE LLM LOGIC (you can replace this with real AI later)
  let type: "note" | "task" = "note";
  let content = message;

  const lower = message.toLowerCase();

  if (
    lower.includes("remind") ||
    lower.includes("todo") ||
    lower.includes("task") ||
    lower.includes("do this") ||
    lower.includes("need to")
  ) {
    type = "task";
  }

  return NextResponse.json({ type, content });
}
