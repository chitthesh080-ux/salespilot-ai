"use client";

import { useEffect } from "react";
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
  Sparkles,
  Loader2,
} from "lucide-react";

export default function ConversationSection({
  customerId,
  customer,
}: {
  customerId: string;
  customer?: {
    name?: string;
    email?: string;
  };
}) {
  const queryClient = useQueryClient();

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

        queryClient.invalidateQueries({
          queryKey: ["recent-customer-messages"],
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
      sender: "sales",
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
    customer={customer}
    conversations={data}
/>
            )}

          </div>

          <div className="border-t bg-white p-5">

            <ChatInput
              onSend={handleSend}
            />

            {mutation.isError && (
              <p role="alert" className="mt-2 text-sm text-red-600">
                Message could not be sent. Please try again.
              </p>
            )}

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