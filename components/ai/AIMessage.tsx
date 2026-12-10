"use client";

import { Bot, User, Copy, RotateCcw } from "lucide-react";

interface Props {
  role: "user" | "assistant";
  content: string;
}

export default function AIMessage({
  role,
  content,
}: Props) {
  const copy = async () => {
    await navigator.clipboard.writeText(content);
  };

  return (
    <div
      className={`flex gap-4 ${
        role === "user" ? "justify-end" : ""
      }`}
    >
      {role === "assistant" && (
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white">
          <Bot size={20} />
        </div>
      )}

      <div
        className={`max-w-[75%] rounded-3xl p-5 shadow ${
          role === "assistant"
            ? "bg-white"
            : "bg-blue-600 text-white"
        }`}
      >
        <p className="whitespace-pre-wrap leading-7">
          {content}
        </p>

        {role === "assistant" && (
          <div className="mt-5 flex gap-2">

            <button
              onClick={copy}
              className="rounded-lg border px-3 py-2 text-sm hover:bg-slate-100"
            >
              <Copy size={15} />
            </button>

            <button className="rounded-lg border px-3 py-2 text-sm hover:bg-slate-100">
              <RotateCcw size={15} />
            </button>

          </div>
        )}
      </div>

      {role === "user" && (
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-white">
          <User size={20} />
        </div>
      )}
    </div>
  );
}