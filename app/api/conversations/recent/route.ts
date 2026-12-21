import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Conversation from "@/models/Conversation";

export async function GET() {
  try {
    await connectDB();

    const messages = await Conversation.aggregate([
      { $match: { sender: "customer" } },
      { $sort: { createdAt: -1 } },
      { $limit: 8 },
      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "_id",
          as: "customer",
        },
      },
      { $unwind: "$customer" },
      {
        $project: {
          customerId: 1,
          customerName: "$customer.name",
          customerCompany: "$customer.company",
          message: 1,
          createdAt: 1,
        },
      },
    ]);

    return NextResponse.json(messages);
  } catch (error) {
    console.error("Recent customer messages error:", error);

    return NextResponse.json(
      { message: "Failed to fetch recent customer messages" },
      { status: 500 }
    );
  }
}
