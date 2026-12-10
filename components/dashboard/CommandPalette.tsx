"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Users,
  MessageCircle,
  Bot,
  BarChart3,
  CalendarDays,
} from "lucide-react";
import { useRouter } from "next/navigation";

const commands = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: BarChart3,
  },
  {
    name: "Customers",
    href: "/customers",
    icon: Users,
  },
  {
    name: "Pipeline",
    href: "/pipeline",
    icon: BarChart3,
  },
  {
    name: "Conversations",
    href: "/conversations",
    icon: MessageCircle,
  },
  {
    name: "Meetings",
    href: "/meetings",
    icon: CalendarDays,
  },
  {
    name: "AI Assistant",
    href: "/ai-assistant",
    icon: Bot,
  },
];

export default function CommandPalette() {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }

      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handler);

    return () =>
      window.removeEventListener("keydown", handler);
  }, []);

  const filtered = commands.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-start justify-center bg-black/40 pt-28">

      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">

        <div className="flex items-center border-b px-5">

          <Search className="text-slate-400" />

          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-full px-4 py-5 outline-none"
          />

        </div>

        <div className="max-h-[450px] overflow-y-auto">

          {filtered.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => {
                  router.push(item.href);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-4 px-6 py-4 text-left hover:bg-slate-100"
              >
                <Icon size={20} />

                <span>{item.name}</span>

              </button>
            );
          })}

        </div>

      </div>

    </div>
  );
}