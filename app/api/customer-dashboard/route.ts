
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import Customer from "@/models/Customer";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const token = req.cookies.get("token")?.value;
    const jwtSecret = process.env.JWT_SECRET;

    if (!token || !jwtSecret) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(
      token,
      jwtSecret
    ) as { userId: string };

    const user = await User.findById(decoded.userId);

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    // Find existing customer or create a linked record
    const customer = await Customer.findOneAndUpdate(
      { userId: user._id },
      {
        $setOnInsert: {
          userId: user._id,
          name: user.name,
          email: user.email,
          status: "Lead",
          leadScore: 50,
          budget: 0,
          phone: "",
          company: "",
          industry: "",
          notes: "",
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    if (!customer) {
      return NextResponse.json(
        { message: "Customer not found" },
        { status: 404 }
      );
    }

    const dashboardCustomer = customer.toObject();

    return NextResponse.json(dashboardCustomer, {
      headers: {
        "Cache-Control": "no-store",
      },
    });

  } catch (error) {
    console.error("Customer Dashboard Error:", error);

    return NextResponse.json(
      { message: "Server Error" },
      { status: 500 }
    );
  }
}
