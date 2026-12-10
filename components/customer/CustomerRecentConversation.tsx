"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getConversations,
  saveConversation,
} from "@/services/customer";

import { MessageCircle, Send } from "lucide-react";

interface Props {
  customer: any;
}

export default function CustomerRecentConversation({
  customer,
}: Props) {
  const queryClient = useQueryClient();

  const [message, setMessage] = useState("");

 const { data = [] } = useQuery({
  queryKey: ["conversation", customer._id],
  queryFn: () => getConversations(customer._id),

  refetchInterval: 2000,
  refetchOnWindowFocus: true,
});

  const mutation = useMutation({
    mutationFn: saveConversation,

    onSuccess: () => {
      setMessage("");

      queryClient.invalidateQueries({
        queryKey: ["conversation", customer._id],
      });
    },
  });

  function handleSend() {
    if (!message.trim()) return;

    mutation.mutate({
      customerId: customer._id,
      sender: "customer",
      message,
    });
  }

  return (
    <div className="border rounded-xl bg-white shadow-sm p-6">

      <div className="flex items-center gap-2 mb-5">

        <MessageCircle className="text-blue-600" />

        <h2 className="text-xl font-bold">
          Latest Conversation
        </h2>

      </div>

      <div className="space-y-3 h-[320px] overflow-y-auto">

        {data.map((msg: any) => (

          <div
            key={msg._id}
            className={`flex ${
              msg.sender === "customer"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`max-w-[80%] rounded-xl px-4 py-3 ${
                msg.sender === "customer"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100"
              }`}
            >

              <div className="text-xs font-semibold mb-1">

                {msg.sender === "customer"
                  ? "You"
                  : "Sales"}

              </div>

              {msg.message}

            </div>

          </div>

        ))}

      </div>

      <div className="mt-5 flex gap-3">

        <input
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          placeholder="Type message..."
          className="flex-1 border rounded-xl px-4 py-3"
        />

        <button
          onClick={handleSend}
          disabled={mutation.isPending}
          className="bg-blue-600 text-white px-5 rounded-xl flex items-center gap-2"
        >
          <Send size={18} />

          Send
        </button>

      </div>

    </div>
  );
}