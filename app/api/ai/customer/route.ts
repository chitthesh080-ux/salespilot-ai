import { NextResponse } from "next/server";
import { ai } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log("BODY:", body);

    const { customer, question } = body;

    if (!customer) {
      return NextResponse.json(
        {
          message: "Customer missing",
        },
        {
          status: 400,
        }
      );
    }

    if (!question) {
      return NextResponse.json(
        {
          message: "Question missing",
        },
        {
          status: 400,
        }
      );
    }

    const prompt = `
You are an AI assistant for SalesPilot CRM.

Customer Details:
Name: ${customer.name ?? ""}
Company: ${customer.company ?? ""}
Status: ${customer.status ?? ""}
Lead Score: ${customer.leadScore ?? ""}
Budget: ${customer.budget ?? ""}
Notes: ${customer.notes ?? ""}

Customer Question:
${question}

Answer professionally in simple English.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    console.log("Gemini Response:", response);

    return NextResponse.json({
      answer: response.text,
    });

  } catch (err: any) {
    console.error("CUSTOMER AI ERROR:");
    console.error(err);

    return NextResponse.json(
      {
        message: "AI Error",
        error: err.message,
      },
      {
        status: 500,
      }
    );
  }
}