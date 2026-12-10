import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "@/lib/mongodb";

import User from "@/models/User";
import Customer from "@/models/Customer";

export async function POST(req: Request) {
  try {
    await connectDB();

    const {
      name,
      email,
      password,
      role,
    } = await req.json();

    const existing = await User.findOne({
      email,
    });

    if (existing) {
      return NextResponse.json(
        {
          message: "User already exists",
        },
        {
          status: 400,
        }
      );
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "customer",
    });

    // Automatically create CRM Customer
    if ((role || "customer") === "customer") {
      await Customer.create({
        userId: user._id,
        name,
        email,
        leadScore: 50,
        status: "Lead",
      });
    }

    return NextResponse.json({
      success: true,
      user,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Registration Failed",
      },
      {
        status: 500,
      }
    );
  }
}