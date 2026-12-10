"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import axios from "axios";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import KanbanColumn from "./KanbanColumn";

export interface Lead {
  _id: string;
  name: string;
  company: string;
  leadScore: number;
  budget: number;
  status: string;
}

interface Props {
  leads: Lead[];
}

const columns = [
  "Lead",
  "Qualified",
  "Proposal",
  "Negotiation",
  "Won",
  "Lost",
];

export default function KanbanBoard({
  leads,
}: Props) {
  const [items, setItems] = useState(leads);

  const sensors = useSensors(
    useSensor(PointerSensor)
  );

  async function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) return;

    setItems((prev) =>
      prev.map((lead) =>
        lead._id === active.id
          ? {
              ...lead,
              status: String(over.id),
            }
          : lead
      )
    );

   await axios.put("/api/customers/status", {
  id: active.id,
  status: String(over.id),
});
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
    >
      <div className="grid grid-cols-6 gap-5">

        {columns.map((column) => (

          <SortableContext
            key={column}
            items={items
              .filter((x) => x.status === column)
              .map((x) => x._id)}
            strategy={
              verticalListSortingStrategy
            }
          >
            <KanbanColumn
              title={column}
              id={column}
              leads={items.filter(
                (x) => x.status === column
              )}
            />
          </SortableContext>

        ))}

      </div>
    </DndContext>
  );
}