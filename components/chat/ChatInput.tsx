"use client";

import { useState } from "react";
import {
  SendHorizonal,
  Sparkles,
  Paperclip,
} from "lucide-react";

interface Props {
  onSend: (message: string) => void;
}

export default function ChatInput({
  onSend,
}: Props) {
  const [text, setText] = useState("");

  function handleSend() {
    if (!text.trim()) return;

    onSend(text);

    setText("");
  }

  return (
    <div className="rounded-2xl border bg-white shadow-sm p-4">

      <div className="flex items-end gap-3">

        <textarea
          rows={1}
          value={text}
          placeholder="Type a message..."
          onChange={(e) =>
            setText(e.target.value)
          }
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey
            ) {
              e.preventDefault();

              handleSend();
            }
          }}
          className="flex-1 resize-none rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Attachment */}

        <button
          className="h-11 w-11 rounded-xl border hover:bg-gray-100 transition"
          title="Attachment (Coming Soon)"
        >
          <Paperclip size={18} />
        </button>

        {/* AI */}

        <button
          className="h-11 w-11 rounded-xl bg-violet-100 text-violet-700 hover:bg-violet-200 transition"
          title="AI Assistant (Coming Soon)"
        >
          <Sparkles size={18} />
        </button>

        {/* Send */}

        <button
          onClick={handleSend}
          className="h-11 w-11 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition flex items-center justify-center"
        >
          <SendHorizonal size={18} />
        </button>

      </div>

      <div className="mt-3 text-xs text-gray-500 flex justify-between">

        <span>
          Press <b>Enter</b> to send • <b>Shift + Enter</b> for a new line
        </span>

        <span>
          AI Sales Copilot
        </span>

      </div>

    </div>
  );
}