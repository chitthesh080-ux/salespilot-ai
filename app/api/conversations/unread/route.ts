import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Conversation from "@/models/Conversation";

export async function GET() {
  await connectDB();

  const unread = await Conversation.aggregate([
    {
      $match: {
        sender: "customer",
        read: false,
      },
    },
    {
      $group: {
        _id: "$customerId",
        count: {
          $sum: 1,
        },
      },
    },
  ]);

  return NextResponse.json(unread);
}