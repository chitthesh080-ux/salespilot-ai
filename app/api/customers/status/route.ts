import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Customer from "@/models/Customer";

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const { id, status } = await req.json();

    await Customer.findOneAndUpdate(
      { _id: id },
      {
        $set: {
          status,
        },
      },
      {
        new: true,
      }
    );

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}