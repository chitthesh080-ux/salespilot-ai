"use client";

import { Send, Paperclip, Mic } from "lucide-react";
import { useState } from "react";

interface Props {
  onSend: (text: string) => void;
}

export default function AIInput({
  onSend,
}: Props) {
  const [text, setText] = useState("");

  function submit() {
    if (!text.trim()) return;

    onSend(text);

    setText("");
  }

  return (
    <div className="border-t bg-white p-5">

      <div className="flex items-center gap-3">

        <button className="rounded-xl border p-3 hover:bg-slate-100">
          <Paperclip />
        </button>

        <button className="rounded-xl border p-3 hover:bg-slate-100">
          <Mic />
        </button>

        <input
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter")
              submit();
          }}
          placeholder="Ask SalesPilot AI..."
          className="flex-1 rounded-xl border px-5 py-4 outline-none"
        />

        <button
          onClick={submit}
          className="rounded-xl bg-blue-600 p-4 text-white hover:bg-blue-700"
        >
          <Send />
        </button>

      </div>

    </div>
  );
}