import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectDB } from "../../../../lib/mongodb";
import User from "../../../../models/User";
import { generateToken } from "../../../../lib/jwt";

  export async function POST(req: Request) {
  console.log("🔥 Login API called");
  try {
    await connectDB();

    const { email, password } = await req.json();

    const user = await (User as any).findOne({ email });

    if (!user) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 }
      );
    }

    const validPassword = await bcrypt.compare(
      password,
      user.password
    );
console.log("Email:", email);
console.log("Entered Password:", password);
console.log("User Found:", !!user);
console.log("Password Match:", validPassword);
    if (!validPassword) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = generateToken(user._id.toString());

   const response = NextResponse.json({
  success: true,

  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
});

    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error("Login Error:", error);

    return NextResponse.json(
      {
        message: "Login failed.",
      },
      {
        status: 500,
      }
    );
  }
}