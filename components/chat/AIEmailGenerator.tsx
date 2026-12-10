"use client";

import { useState } from "react";

import { generateAIEmail } from "@/services/aiEmail";

interface Props {
  conversation: string;
}

export default function AIEmailGenerator({
  conversation,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const [email, setEmail] =
    useState("");

  async function generate() {
    setLoading(true);

    try {
      const result =
        await generateAIEmail(
          conversation
        );

      setEmail(result);

    } finally {
      setLoading(false);
    }
  }

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    alert("Email copied!");
  }

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm space-y-4">

      <div className="flex items-center justify-between">

        <h2 className="text-xl font-bold">
          ✉️ AI Email Generator
        </h2>

        <button
          onClick={generate}
          disabled={loading}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading
            ? "Generating..."
            : "Generate Email"}
        </button>

      </div>

      {email && (
        <>
          <textarea
            value={email}
            readOnly
            rows={14}
            className="w-full rounded-lg border p-4"
          />

          <button
            onClick={copyEmail}
            className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            Copy Email
          </button>
        </>
      )}

    </div>
  );
}