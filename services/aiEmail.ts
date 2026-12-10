import axios from "axios";

export async function generateAIEmail(
  conversation: string
) {
  const res = await axios.post(
    "/api/ai/email",
    {
      conversation,
    }
  );

  return res.data.email;
}