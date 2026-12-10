"use client";

import { useState } from "react";

import AIMessage from "./AIMessage";
import AIInput from "./AIInput";
import TypingIndicator from "./TypingIndicator";
import { askDashboardAI } from "@/services/dashboardAI";
const [loading, setLoading] = useState(false);
export default function AIChat() {
type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const [messages, setMessages] = useState<ChatMessage[]>([
  {
    role: "assistant",
    content:
      "Hello 👋 I'm SalesPilot AI. How can I help you today?",
  },
]);
  async function send(text: string) {
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: text,
      },
    ]);

    const reply = await askDashboardAI(text);

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: reply,
      },
    ]);
  }

  return (
    <div className="flex h-[700px] flex-col overflow-hidden rounded-3xl border bg-slate-50 shadow">

      <div className="flex-1 space-y-6 overflow-y-auto p-8">

        {messages.map((msg, i) => (
          <AIMessage
            key={i}
            role={msg.role}
            content={msg.content}
          />
        ))}

      </div>

      <AIInput onSend={send} />

    </div>
  );
}