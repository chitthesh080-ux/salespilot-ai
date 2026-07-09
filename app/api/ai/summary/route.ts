import { NextResponse } from "next/server";
import { ai } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { conversation } = await req.json();

   const prompt = `
You are an expert AI Sales CRM Assistant.

Analyze the following customer conversation.

Return ONLY valid JSON.

{
  "summary":"",
  "leadScore":0,
  "sentiment":"",
  "buyingIntent":"",
  "objections":[],
  "missingInfo":[],
  "nextAction":"",
  "probability":0,
  "followUp":"",
  "reply":""
}

Rules:
- Return ONLY valid JSON.
- Do NOT use markdown.
- Do NOT wrap the response in \`\`\`.
- leadScore must be an integer between 0 and 100.
- probability must be an integer between 0 and 100.
- sentiment must be one of: Positive, Neutral, Negative.
- objections must be an array of strings.
- missingInfo must be an array of strings.

Conversation:

${conversation}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text ?? "";

    // Remove markdown if Gemini returns it
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let result;

    try {
      result = JSON.parse(cleaned);
    } catch (error) {
      console.error("Gemini returned invalid JSON:", cleaned);

      return NextResponse.json(
        {
          error: "Gemini returned invalid JSON.",
          raw: cleaned,
        },
        {
          status: 500,
        }
      );
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error("AI Error:", err);

    return NextResponse.json(
      {
        error: "Failed to generate AI analysis.",
      },
      {
        status: 500,
      }
    );
  }
}