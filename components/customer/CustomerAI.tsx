"use client";

import { useState } from "react";
import { askCustomerAI } from "@/services/customerAI";

interface Props {
  customer: any;
}

export default function CustomerAI({
  customer,
}: Props) {
  const [question, setQuestion] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleAsk() {
    if (!question.trim()) return;

    setLoading(true);

    try {
      const res =
        await askCustomerAI(
          customer,
          question
        );

      setAnswer(res.answer);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border rounded-2xl bg-white shadow p-6">

      <h2 className="text-2xl font-bold mb-5">

        🤖 AI Assistant

      </h2>

      <textarea
        rows={3}
        value={question}
        placeholder="Ask anything..."
        onChange={(e)=>
          setQuestion(e.target.value)
        }
        className="w-full border rounded-xl p-3"
      />

      <button
        onClick={handleAsk}
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl"
      >
        {loading
          ? "Thinking..."
          : "Ask AI"}
      </button>

      {answer && (

        <div className="mt-6 rounded-xl bg-slate-100 p-4 whitespace-pre-wrap">

          {answer}

        </div>

      )}

    </div>
  );
}