import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function generateEmail(
  conversation: string
) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
You are an expert sales representative.

Based on this customer conversation, generate a professional follow-up email.

Requirements:

- Friendly tone
- Professional
- Thank the customer
- Mention discussed requirements
- Mention next steps
- End politely

Conversation:

${conversation}

Return only the email.
`;

  const result = await model.generateContent(prompt);

  return result.response.text();
}