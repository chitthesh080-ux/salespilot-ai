"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { IndianRupee } from "lucide-react";

export default function LeadCard({
  lead,
}: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: lead._id,
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(
          transform
        ),
        transition,
      }}
      {...attributes}
      {...listeners}
      className="cursor-grab rounded-xl bg-white p-4 shadow transition hover:shadow-lg"
    >
      <img
        src={`https://ui-avatars.com/api/?name=${lead.name}`}
        className="mb-3 h-12 w-12 rounded-full"
      />

      <h3 className="font-semibold">
        {lead.name}
      </h3>

      <p className="text-sm text-slate-500">
        {lead.company}
      </p>

      <div className="mt-4 flex items-center justify-between">

        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700">
          {lead.leadScore}%
        </span>

        <div className="flex items-center gap-1 font-semibold">
          <IndianRupee size={15} />
          {lead.budget.toLocaleString()}
        </div>

      </div>

    </div>
  );
}