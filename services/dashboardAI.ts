import axios from "axios";

export async function askDashboardAI(
  prompt: string
) {
  const res = await axios.post(
    "/api/ai/copilot",
    {
      conversation: prompt,
    }
  );

  return res.data.reply;
}