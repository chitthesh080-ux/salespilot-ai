"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getConversations } from "@/services/customer";
import { generateSummary } from "@/services/ai";
import AIAnalysisCard from "./AIAnalysisCard";
import { Button } from "@/components/ui/button";

export default function AISummary({
  customerId,
}: {
  customerId: string;
}) {
  const [analysis, setAnalysis] = useState<any>();

  const { data } = useQuery({
    queryKey: ["conversation", customerId],
    queryFn: () => getConversations(customerId),
  });

  async function handleGenerate() {
    const text =
      data
        ?.map(
          (m: any) =>
            `${m.sender}: ${m.message}`
        )
        .join("\n") || "";

    const result = await generateSummary(text);

    setAnalysis(result);
  }

  return (
    <div className="space-y-6">

      <Button onClick={handleGenerate}>
        🤖 Analyze Conversation
      </Button>

      {analysis && (
        <AIAnalysisCard
          data={analysis}
        />
      )}

    </div>
  );
}