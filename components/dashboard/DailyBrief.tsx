"use client";

import { Sparkles, TrendingUp, AlertTriangle, Phone } from "lucide-react";

interface Props {
  revenueGrowth: number;
  followUps: number;
  highPriorityLead: string;
}

export default function DailyBrief({
  revenueGrowth,
  followUps,
  highPriorityLead,
}: Props) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-xl">

      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="relative">

        <div className="mb-6 flex items-center gap-3">

          <div className="rounded-xl bg-cyan-500/20 p-3">
            <Sparkles className="h-6 w-6 text-cyan-300" />
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              AI Daily Brief
            </h2>

            <p className="text-sm text-slate-300">
              Personalized recommendations for today
            </p>
          </div>

        </div>

        <div className="grid gap-4 md:grid-cols-3">

          <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur">

            <TrendingUp className="mb-3 h-8 w-8 text-green-400" />

            <p className="text-sm text-slate-300">
              Revenue Forecast
            </p>

            <h3 className="mt-2 text-3xl font-bold">
              +{revenueGrowth}%
            </h3>

            <p className="mt-1 text-sm text-green-300">
              Expected growth
            </p>

          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur">

            <Phone className="mb-3 h-8 w-8 text-blue-400" />

            <p className="text-sm text-slate-300">
              Follow-ups Today
            </p>

            <h3 className="mt-2 text-3xl font-bold">
              {followUps}
            </h3>

            <p className="mt-1 text-sm text-blue-300">
              Pending calls
            </p>

          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur">

            <AlertTriangle className="mb-3 h-8 w-8 text-yellow-400" />

            <p className="text-sm text-slate-300">
              High Priority Lead
            </p>

            <h3 className="mt-2 text-xl font-semibold">
              {highPriorityLead}
            </h3>

            <p className="mt-1 text-sm text-yellow-300">
              Contact immediately
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}