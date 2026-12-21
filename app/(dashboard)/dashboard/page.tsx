"use client";

import { useQuery } from "@tanstack/react-query";

import { getDashboard } from "@/services/dashboard";

import KPIGrid from "@/components/dashboard/KPIGrid";
import DailyBrief from "@/components/dashboard/DailyBrief";
import RevenueChart from "@/components/dashboard/RevenueChart";
import BusinessInsights from "@/components/dashboard/BusinessInsights";
import TopCustomers from "@/components/dashboard/TopCustomers";

import SalesFunnel from "@/components/dashboard/SalesFunnel";
import RecentCustomerMessages from "@/components/dashboard/RecentCustomerMessages";
import NotificationPanel from "@/components/dashboard/NotificationPanel";

import FloatingAIAssistant from "@/components/dashboard/FloatingAIAssistant";
import { askDashboardAI } from "@/services/dashboardAI";


export default function DashboardPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
  });

  if (isLoading) {
    return (
      <div className="grid min-h-[70vh] place-items-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="grid min-h-[70vh] place-items-center">
        <div className="rounded-2xl border bg-white px-8 py-6 text-center">
          <h1 className="font-semibold text-slate-900">Dashboard unavailable</h1>
          <p className="mt-1 text-sm text-slate-500">Please refresh and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-600">Overview</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-950">Sales Dashboard</h1>
      </div>

      <DailyBrief
        revenueGrowth={data.revenueGrowth}
        followUps={7}
        highPriorityLead="Rahul Enterprises"
      />

      <KPIGrid data={data} />

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart data={data.monthlyRevenue} />
        <SalesFunnel data={data.statusCounts} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <BusinessInsights data={data} />
        <TopCustomers customers={data.topCustomers} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentCustomerMessages />
        <NotificationPanel />
      </div>

      <FloatingAIAssistant onAsk={askDashboardAI} />
    </div>
  );
}