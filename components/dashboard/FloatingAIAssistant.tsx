"use client";

import { useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";

interface Props {
  onAsk?: (prompt: string) => Promise<string>;
}

export default function FloatingAIAssistant({
  onAsk,
}: Props) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<
    {
      role: "user" | "assistant";
      text: string;
    }[]
  >([
    {
      role: "assistant",
      text: "Hi 👋 I'm SalesPilot AI. How can I help you today?",
    },
  ]);

  async function ask() {
    if (!question.trim()) return;

    const text = question;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text,
      },
    ]);

    setQuestion("");

    setLoading(true);

    try {
      let answer =
        "AI service not connected.";

      if (onAsk) {
        answer = await onAsk(text);
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: answer,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-8 right-8 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-2xl transition hover:scale-110"
      >
        <Bot size={30} />
      </button>

      {open && (
        <div className="fixed bottom-28 right-8 z-50 flex h-[650px] w-[420px] flex-col overflow-hidden rounded-3xl border bg-white shadow-2xl">

          <div className="flex items-center justify-between bg-gradient-to-r from-slate-900 to-slate-800 p-5 text-white">

            <div className="flex items-center gap-3">

              <Sparkles />

              <div>

                <h2 className="font-bold">
                  SalesPilot AI
                </h2>

                <p className="text-xs text-slate-300">
                  Online
                </p>

              </div>

            </div>

            <button onClick={() => setOpen(false)}>
              <X />
            </button>

          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-5">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[85%] rounded-2xl p-3 ${
                  msg.role === "assistant"
                    ? "bg-white"
                    : "ml-auto bg-blue-600 text-white"
                }`}
              >
                {msg.text}
              </div>
            ))}

          </div>

          <div className="border-t bg-white p-4">

            <div className="flex gap-2">

              <input
                value={question}
                onChange={(e) =>
                  setQuestion(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") ask();
                }}
                placeholder="Ask SalesPilot AI..."
                className="flex-1 rounded-xl border p-3 outline-none"
              />

              <button
                disabled={loading}
                onClick={ask}
                className="rounded-xl bg-blue-600 px-4 text-white"
              >
                <Send size={18} />
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
}