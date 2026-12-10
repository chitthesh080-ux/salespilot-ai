"use client";

import { Sparkles, Plus } from "lucide-react";

interface Props {
  onNewChat: () => void;
}

export default function AIHeader({ onNewChat }: Props) {
  return (
    <div className="flex items-center justify-between border-b bg-white px-8 py-6">

      <div className="flex items-center gap-4">

        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 p-3 text-white shadow-lg">
          <Sparkles size={26} />
        </div>

        <div>

          <h1 className="text-3xl font-bold">
            SalesPilot AI
          </h1>

          <p className="text-slate-500">
            Your AI Sales Assistant
          </p>

        </div>

      </div>

      <button
        onClick={onNewChat}
        className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
      >
        <Plus size={18} />
        New Chat
      </button>

    </div>
  );
}