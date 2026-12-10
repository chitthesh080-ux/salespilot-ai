import axios from "axios";

export async function markConversationRead(
  customerId: string
) {
  const res = await axios.put(
    "/api/conversations/read",
    {
      customerId,
    }
  );

  return res.data;
}