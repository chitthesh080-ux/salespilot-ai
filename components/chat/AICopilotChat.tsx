"use client";

import { useState } from "react";
import { askCopilot } from "@/services/copilot";

interface Props {
  conversation: string;
}

export default function AICopilotChat({
  conversation,
}: Props) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAsk() {
    if (!question.trim()) return;

    setLoading(true);

    try {
      const res = await askCopilot(
        conversation,
        question
      );

      setAnswer(res.answer);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6 border rounded-xl p-5">

      <h2 className="font-bold text-xl mb-4">
        🤖 Ask AI Copilot
      </h2>

      <textarea
        rows={3}
        className="w-full border rounded-lg p-3"
        placeholder="Ask AI anything..."
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
      />

      <button
        onClick={handleAsk}
        className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        {loading
          ? "Thinking..."
          : "Ask AI"}
      </button>

      {answer && (

        <div className="mt-5 rounded-lg bg-slate-100 p-4 whitespace-pre-wrap">

          {answer}

        </div>

      )}

    </div>
  );
}