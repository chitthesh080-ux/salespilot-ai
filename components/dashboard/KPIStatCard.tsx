"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import CountUp from "react-countup";

interface Props {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change: number;
  icon: React.ReactNode;
}

export default function KPIStatCard({
  title,
  value,
  prefix = "",
  suffix = "",
  change,
  icon,
}: Props) {
  const positive = change >= 0;

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {prefix}
            <CountUp end={value} duration={1.5} separator="," />
            {suffix}
          </h2>

        </div>

        <div className="rounded-xl bg-slate-100 p-4 group-hover:bg-blue-600 group-hover:text-white transition">
          {icon}
        </div>

      </div>

      <div className="mt-5 flex items-center gap-2">

        {positive ? (
          <ArrowUpRight className="h-4 w-4 text-green-600" />
        ) : (
          <ArrowDownRight className="h-4 w-4 text-red-600" />
        )}

        <span
          className={`text-sm font-semibold ${
            positive
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {positive ? "+" : ""}
          {change}%
        </span>

        <span className="text-sm text-slate-400">
          vs last month
        </span>

      </div>

    </div>
  );
}