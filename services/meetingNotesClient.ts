import axios from "axios";

export async function getMeetingNotes(
  conversation: string
) {
  const res = await axios.post(
    "/api/ai/meeting-notes",
    {
      conversation,
    }
  );

  return res.data.notes;
}