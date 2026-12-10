"use client";

import { useState, useEffect } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  saveConversation,
  getConversations,
} from "@/services/customer";

import { markConversationRead } from "@/services/readConversation";

import ChatWindow from "@/components/chat/ChatWindow";
import ChatInput from "@/components/chat/ChatInput";
import AIReplyPanel from "@/components/chat/AIReplyPanel";

import {
  User,
  Briefcase,
  Sparkles,
  Loader2,
} from "lucide-react";

export default function ConversationSection({
  customerId,
}: {
  customerId: string;
}) {
  const queryClient = useQueryClient();

  const [sender, setSender] = useState<
    "customer" | "sales"
  >("sales");

  const {
    data = [],
    isLoading,
  } = useQuery({
    queryKey: ["conversation", customerId],
    queryFn: () => getConversations(customerId),

    refetchInterval: 1000,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    async function markRead() {
      try {
        await markConversationRead(customerId);

        queryClient.invalidateQueries({
          queryKey: ["unread"],
        });
      } catch (err) {
        console.error(err);
      }
    }

    markRead();
  }, [customerId, queryClient]);

  const mutation = useMutation({
    mutationFn: saveConversation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["conversation", customerId],
      });

      queryClient.invalidateQueries({
        queryKey: ["unread"],
      });
    },
  });

  function handleSend(message: string) {
    mutation.mutate({
      customerId,
      sender,
      message,
    });
  }

  return (
    <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">

      {/* Header */}

      <div className="border-b px-6 py-4 flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold">
            Conversation
          </h2>

          <p className="text-sm text-gray-500">
            Live customer communication
          </p>

        </div>

        <div className="flex items-center gap-2">

          {sender === "sales" ? (
            <Briefcase className="w-4 h-4" />
          ) : (
            <User className="w-4 h-4" />
          )}

          <select
            value={sender}
            onChange={(e) =>
              setSender(
                e.target.value as
                  | "customer"
                  | "sales"
              )
            }
            className="border rounded-lg px-3 py-2"
          >
            <option value="sales">
              Sales
            </option>

            <option value="customer">
              Customer
            </option>

          </select>

        </div>

      </div>

      {/* Body */}

      <div className="grid lg:grid-cols-3">

        {/* Chat */}

        <div className="lg:col-span-2 border-r bg-slate-50">

          <div className="h-[620px] overflow-hidden">

            {isLoading ? (

              <div className="flex items-center justify-center h-full gap-3 text-gray-500">

                <Loader2 className="animate-spin h-5 w-5" />

                Loading Conversation...

              </div>

            ) : (
<ChatWindow
    conversations={data}
/>
            )}

          </div>

          <div className="border-t bg-white p-5">

            <ChatInput
              onSend={handleSend}
            />

          </div>

        </div>

        {/* AI */}

        <div className="bg-white">

          <div className="border-b p-5 flex items-center gap-2">

            <Sparkles className="text-blue-600" />

            <h2 className="font-bold text-xl">
              AI Sales Copilot
            </h2>

          </div>

          <div className="p-5">

            <AIReplyPanel
              analysis={data}
            />

          </div>

        </div>

      </div>

    </div>
  );
}