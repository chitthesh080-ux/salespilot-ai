import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Conversation from "@/models/Conversation";

export async function GET(req: Request) {
  await connectDB();

  const { searchParams } = new URL(req.url);

  const customerId = searchParams.get("customerId");

  const conversations = await Conversation.find({
    customerId,
  }).sort({
    createdAt: 1,
  });

  return NextResponse.json(conversations);
}

export async function POST(req: Request) {
  await connectDB();

  const body = await req.json();

  const conversation = await Conversation.create(body);

  return NextResponse.json(conversation);
}