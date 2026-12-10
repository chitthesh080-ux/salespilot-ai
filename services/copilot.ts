import axios from "axios";

export async function askCopilot(
  conversation: string,
  question: string
) {
  const res = await axios.post(
    "/api/ai/copilot",
    {
      conversation,
      question,
    }
  );

  return res.data;
}