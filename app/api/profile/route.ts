import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

import { connectDB } from "@/lib/mongodb";

import User from "@/models/User";
import Profile from "@/models/Profile";

export async function GET(req: NextRequest) {
  await connectDB();

  const token = req.cookies.get("token")?.value;

  if (!token)
    return NextResponse.json({}, { status: 401 });

  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET!
  ) as any;

  const user = await User.findById(decoded.userId);

  let profile = await Profile.findOne({
    userId: user._id,
  });

  if (!profile) {
    profile = await Profile.create({
      userId: user._id,
      name: user.name,
      email: user.email,
    });
  }

  return NextResponse.json(profile);
}

export async function PUT(req: NextRequest) {
  await connectDB();

  const token = req.cookies.get("token")?.value;

  if (!token)
    return NextResponse.json({}, { status: 401 });

  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET!
  ) as any;

  const body = await req.json();

  const profile =
    await Profile.findOneAndUpdate(
      {
        userId: decoded.userId,
      },
      body,
      {
        new: true,
      }
    );

  return NextResponse.json(profile);
}