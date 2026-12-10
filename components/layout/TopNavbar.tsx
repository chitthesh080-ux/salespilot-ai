"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  Moon,
  Sun,
  Search,
  Sparkles,
  Command,
  ChevronDown,
} from "lucide-react";

export default function TopNavbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur dark:bg-slate-900/80">

      <div className="flex h-20 items-center justify-between px-8">

        <div className="flex items-center gap-4">

          <div className="relative w-[420px]">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              placeholder="Search customers, meetings, invoices..."
              className="w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-20 outline-none transition focus:border-blue-500 focus:bg-white"
            />

            <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-lg border bg-white px-2 py-1 text-xs text-slate-500">
              <Command size={12} />
              K
            </div>

          </div>

        </div>

        <div className="flex items-center gap-4">

          <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 text-white shadow-lg transition hover:scale-105">

            <Sparkles size={18} />

            AI Actions

          </button>

          <button className="relative rounded-xl border p-3 hover:bg-slate-100">

            <Bell size={20} />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />

          </button>

          <button
            onClick={() => setDark(!dark)}
            className="rounded-xl border p-3 hover:bg-slate-100"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className="flex items-center gap-3 rounded-xl border px-3 py-2 hover:bg-slate-100">

            <img
              src="https://ui-avatars.com/api/?background=2563eb&color=fff&name=Sales+Manager"
              className="h-11 w-11 rounded-full"
              alt="Profile"
            />

            <div className="text-left">

              <h3 className="font-semibold">
                Sales Manager
              </h3>

              <p className="text-xs text-slate-500">
                Administrator
              </p>

            </div>

            <ChevronDown size={18} />

          </button>

        </div>

      </div>

    </header>
  );
}