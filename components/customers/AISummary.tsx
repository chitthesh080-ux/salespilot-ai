"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { getConversations } from "@/services/customer";
import { generateSummary } from "@/services/ai";

import AIAnalysisCard from "./AIAnalysisCard";
import AICopilotChat from "@/components/chat/AICopilotChat";

import { Loader2, Sparkles } from "lucide-react";

import AIMeetingNotes from "@/components/chat/AIMeetingNotes";

import AIEmailGenerator from "@/components/chat/AIEmailGenerator";
export default function AISummary({
  customerId,
}: {
  customerId: string;
}) {
  const [analysis, setAnalysis] = useState<any>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  const { data = [] } = useQuery({
    queryKey: ["conversation", customerId],
    queryFn: () => getConversations(customerId),
  });

  const conversationText = data
    .map(
      (msg: any) =>
        `${msg.sender}: ${msg.message}`
    )
    .join("\n");

  useEffect(() => {
    if (!conversationText.trim()) return;

    async function analyzeConversation() {
      try {
        setLoadingAI(true);

        const result = await generateSummary(
          conversationText
        );

        setAnalysis(result);

      } catch (error) {
        console.error(error);
      } finally {
        setLoadingAI(false);
      }
    }

    analyzeConversation();

  }, [conversationText]);

  return (
    <div className="sticky top-6">

      <div className="rounded-2xl border bg-white shadow-sm">

        {/* Header */}

        <div className="border-b p-5 flex items-center gap-3">

          <Sparkles className="text-blue-600" />

          <div>

            <h2 className="font-bold text-xl">
              AI Sales Copilot
            </h2>

            <p className="text-sm text-gray-500">
              Live conversation intelligence
            </p>

          </div>

        </div>

        {/* Body */}

        <div className="p-5 space-y-6">

          {loadingAI ? (

            <div className="flex items-center gap-3 text-gray-500">

              <Loader2 className="animate-spin h-5 w-5" />

              <span>
                AI is analyzing conversation...
              </span>

            </div>

          ) : analysis ? (

            <>
              <AIAnalysisCard
                data={analysis}
              />

              <AICopilotChat
                conversation={conversationText}
              />

                        <AIEmailGenerator
  conversation={conversationText}
/>
<AIMeetingNotes
  conversation={conversationText}
/>
            </>

          ) : (

            <div className="text-center text-gray-500 py-10">

              <Sparkles className="mx-auto mb-3 h-10 w-10 text-gray-400" />

              <p>
                Start chatting to generate AI insights.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}