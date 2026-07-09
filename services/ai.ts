import axios from "axios";

export async function generateSummary(
  conversation: string
) {
  const res = await axios.post(
    "/api/ai/summary",
    {
      conversation,
    }
  );

  return res.data;
}