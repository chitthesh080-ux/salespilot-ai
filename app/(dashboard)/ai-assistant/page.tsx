"use client";

import { useState } from "react";

import AIHeader from "@/components/ai/AIHeader";
import SuggestedPrompts from "@/components/ai/SuggestedPrompts";
import AIChat from "@/components/ai/AIChat";

export default function AIAssistantPage() {
  const [prompt, setPrompt] = useState("");

  function newChat() {
    setPrompt("");
  }

  return (
    <div className="space-y-8">

      <AIHeader
        onNewChat={newChat}
      />

      <SuggestedPrompts
        onSelect={setPrompt}
      />

      <div className="rounded-3xl border bg-white p-10 shadow-sm">

       <AIChat />

        {prompt ? (
          <div className="rounded-xl bg-slate-50 p-6 text-lg">
            {prompt}
          </div>
        ) : (
          <div className="rounded-xl border-2 border-dashed border-slate-300 p-16 text-center text-slate-500">
            Select a prompt above or start a new conversation.
          </div>
        )}

      </div>

    </div>
  );
}