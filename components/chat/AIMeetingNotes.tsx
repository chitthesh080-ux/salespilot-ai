"use client";

import { useState } from "react";
import { getMeetingNotes } from "@/services/meetingNotesClient";

interface Props {
  conversation: string;
}

export default function AIMeetingNotes({
  conversation,
}: Props) {
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);

    try {
      const result = await getMeetingNotes(
        conversation
      );

      setNotes(result);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-xl font-bold">
          📝 AI Meeting Notes
        </h2>

        <button
          onClick={generate}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
        >
          {loading
            ? "Generating..."
            : "Generate"}
        </button>

      </div>

      {notes && (
        <textarea
          value={notes}
          readOnly
          rows={18}
          className="w-full rounded-lg border p-4"
        />
      )}

    </div>
  );
}