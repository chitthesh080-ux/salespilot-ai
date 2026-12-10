import { NextRequest, NextResponse } from "next/server";

import { generateEmail } from "@/services/emailGenerator";

export async function POST(
  req: NextRequest
) {
  try {
    const { conversation } = await req.json();

    const email =
      await generateEmail(conversation);

    return NextResponse.json({
      email,
    });

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        message: "Failed to generate email",
      },
      {
        status: 500,
      }
    );
  }
}