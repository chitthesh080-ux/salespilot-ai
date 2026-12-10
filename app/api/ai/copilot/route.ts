
import { NextResponse } from "next/server";
import { ai } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { conversation, question } = await req.json();

    const prompt = `
You are an expert AI Sales Copilot.

Conversation:
${conversation}

Salesperson Question:
${question}

Answer professionally.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return NextResponse.json({
      answer: response.text,
    });

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        message: "AI failed",
      },
      {
        status: 500,
      }
    );
  }
}