"use client";

import { useQuery } from "@tanstack/react-query";
import KanbanBoard, { Lead } from "@/components/pipeline/KanbanBoard";
import { getCustomers } from "@/services/customer";

export default function PipelinePage() {
  const { data = [] } = useQuery<Lead[]>({
  queryKey: ["customers"],
  queryFn: getCustomers,
});

  if (!data)
    return null;

  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold">
          Sales Pipeline
        </h1>

        <p className="text-slate-500">
          Drag & Drop leads between stages
        </p>

      </div>

      <KanbanBoard
        leads={data}
      />

    </div>
  );
}