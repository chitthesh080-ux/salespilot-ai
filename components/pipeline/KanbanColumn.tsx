"use client";

import { useDroppable } from "@dnd-kit/core";
import LeadCard from "./LeadCard";

interface Props {
  id: string;
  title: string;
  leads: any[];
}

export default function KanbanColumn({
  id,
  title,
  leads,
}: Props) {
  const { setNodeRef } = useDroppable({
    id,
  });

  return (
    <div
      ref={setNodeRef}
      className="rounded-2xl bg-slate-100 p-4"
    >
      <div className="mb-5 flex items-center justify-between">

        <h2 className="font-bold">
          {title}
        </h2>

        <span className="rounded-full bg-white px-3 py-1 text-sm">
          {leads.length}
        </span>

      </div>

      <div className="space-y-3">

        {leads.map((lead) => (
          <LeadCard
            key={lead._id}
            lead={lead}
          />
        ))}

      </div>

    </div>
  );
}