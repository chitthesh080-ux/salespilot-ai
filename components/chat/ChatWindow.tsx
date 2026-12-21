"use client";

import { useEffect, useRef } from "react";
import {
  MessageSquare,
  Phone,
  Video,
  MoreVertical,
  Bot,
} from "lucide-react";

import ChatBubble from "./ChatBubble";

interface Props {
  customer?: {
    name?: string;
    email?: string;
  };
  conversations: {
    _id: string;
    sender: "customer" | "sales";
    message: string;
    createdAt: string;
  }[];
}

export default function ChatWindow({
  customer,
  conversations,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [conversations]);

  return (
    <div className="flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl border bg-white shadow-lg">

      {/* Header */}
      <div className="flex items-center justify-between border-b bg-white px-6 py-4">

        <div className="flex items-center gap-4">

         <span
           aria-hidden="true"
           className="grid h-12 w-12 place-items-center rounded-full bg-blue-100 font-semibold text-blue-700"
         >
           {customer?.name?.trim().charAt(0).toUpperCase() || "C"}
         </span>

<div>
  <h2 className="font-semibold text-lg">
    {customer?.name ?? "Customer"}
  </h2>

  <p className="text-sm text-green-600">
    ● Online
  </p>
</div>
        </div>

        <div className="flex items-center gap-2">

          <button className="rounded-xl border p-2 hover:bg-slate-100">
            <Phone size={18} />
          </button>

          <button className="rounded-xl border p-2 hover:bg-slate-100">
            <Video size={18} />
          </button>

          <button className="rounded-xl border p-2 hover:bg-slate-100">
            <Bot size={18} />
          </button>

          <button className="rounded-xl border p-2 hover:bg-slate-100">
            <MoreVertical size={18} />
          </button>

        </div>

      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-slate-50 p-6">

        {conversations.length === 0 ? (

          <div className="flex h-full flex-col items-center justify-center">

            <MessageSquare
              size={60}
              className="text-slate-300"
            />

            <h2 className="mt-5 text-xl font-semibold">
              No Conversation Yet
            </h2>

            <p className="mt-2 text-slate-500">
              Start chatting with your customer.
            </p>

          </div>

        ) : (

          <div className="space-y-5">

            {conversations.map((conversation) => (

              <ChatBubble
                key={conversation._id}
                sender={conversation.sender}
                message={conversation.message}
                createdAt={conversation.createdAt}
              />

            ))}

            <div ref={bottomRef} />

          </div>

        )}

      </div>

    </div>
  );
}