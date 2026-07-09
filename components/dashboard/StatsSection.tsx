"use client";

import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "@/services/dashboard";
import StatsCard from "./StatsCard";

export default function StatsSection() {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
    retry: 1,
  });

  if (isLoading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="rounded-xl border border-red-300 bg-red-50 p-6 text-center">
        <h2 className="text-lg font-semibold text-red-600">
          Failed to load dashboard
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          {(error as Error)?.message ||
            "Unable to fetch dashboard data."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
      <StatsCard
        title="Customers"
        value={String(data.totalCustomers ?? 0)}
        subtitle="Registered"
      />

      <StatsCard
        title="Revenue"
        value={`₹${(data.totalRevenue ?? 0).toLocaleString()}`}
        subtitle="Total Budget"
      />

      <StatsCard
        title="Active Leads"
        value={String(data.activeLeads ?? 0)}
        subtitle="In Pipeline"
      />

      <StatsCard
        title="Avg Lead Score"
        value={`${data.avgLeadScore ?? 0}%`}
        subtitle="AI Score"
      />
    </div>
  );
}