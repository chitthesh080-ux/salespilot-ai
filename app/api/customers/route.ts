import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "@/lib/mongodb";

import Customer from "@/models/Customer";
import User from "@/models/User";

export async function GET() {
  await connectDB();

  const customers = await Customer.find().sort({
    createdAt: -1,
  });

  return NextResponse.json(customers);
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const {
      name,
      email,
      password,
      phone,
      company,
      industry,
      budget,
      notes,
    } = await req.json();

    // Check existing customer
    const existingCustomer = await Customer.findOne({
      email,
    });

    if (existingCustomer) {
      return NextResponse.json(
        {
          message: "Customer already exists",
        },
        {
          status: 400,
        }
      );
    }

    // Check existing login
    const existingUser = await User.findOne({
      email,
    });

    if (existingUser) {
      return NextResponse.json(
        {
          message: "User already exists",
        },
        {
          status: 400,
        }
      );
    }

    // Create login account

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "customer",
    });

    // Create CRM customer

    const customer = await Customer.create({
      name,
      email,
      phone,
      company,
      industry,
      budget,
      notes,
      userId: user._id,
      status: "Lead",
      leadScore: 50,
    });

    return NextResponse.json({
      success: true,
      customer,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to create customer",
      },
      {
        status: 500,
      }
    );
  }
}