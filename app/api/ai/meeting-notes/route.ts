import { NextRequest, NextResponse } from "next/server";
import { generateMeetingNotes } from "@/services/meetingNotes";

export async function POST(req: NextRequest) {
  try {
    const { conversation } = await req.json();

    const notes = await generateMeetingNotes(conversation);

    return NextResponse.json({
      notes,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Unable to generate meeting notes",
      },
      {
        status: 500,
      }
    );
  }
}