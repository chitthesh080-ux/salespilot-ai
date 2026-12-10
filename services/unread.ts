import axios from "axios";

export async function getUnread() {
  const res = await axios.get(
    "/api/conversations/unread"
  );

  return res.data;
}