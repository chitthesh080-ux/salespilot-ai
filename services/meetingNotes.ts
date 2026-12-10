import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function generateMeetingNotes(
  conversation: string
) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
You are an expert sales assistant.

Analyze the following meeting transcript and generate:

1. Executive Summary
2. Customer Requirements
3. Customer Pain Points
4. Decisions Taken
5. Action Items (bullet points)
6. Follow-up Date Suggestion

Conversation:

${conversation}

Return the response in markdown.
`;

  const result = await model.generateContent(prompt);

  return result.response.text();
}