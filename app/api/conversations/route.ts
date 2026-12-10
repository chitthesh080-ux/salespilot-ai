import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Conversation from "@/models/Conversation";

export async function GET(req: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const customerId = searchParams.get("customerId");

    if (!customerId) {
      return NextResponse.json(
        {
          message: "Customer ID is required",
        },
        {
          status: 400,
        }
      );
    }

    const conversations = await Conversation.find({
      customerId,
    }).sort({
      createdAt: 1,
    });

    return NextResponse.json(conversations);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch conversations",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const {
      customerId,
      sender,
      message,
    } = await req.json();

    if (!customerId || !sender || !message) {
      return NextResponse.json(
        {
          message: "Missing required fields",
        },
        {
          status: 400,
        }
      );
    }

    const conversation =
      await Conversation.create({
        customerId,
        sender,
        message,

        // Customer messages are unread.
        // Sales messages are already "read".
        read: sender === "customer" ? false : true,
      });

    return NextResponse.json(conversation);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to save conversation",
      },
      {
        status: 500,
      }
    );
  }
}