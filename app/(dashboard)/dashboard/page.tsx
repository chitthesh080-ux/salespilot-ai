"use client";

import { useQuery } from "@tanstack/react-query";

import { getDashboard } from "@/services/dashboard";

import KPIGrid from "@/components/dashboard/KPIGrid";
import DailyBrief from "@/components/dashboard/DailyBrief";
import RevenueChart from "@/components/dashboard/RevenueChart";
import BusinessInsights from "@/components/dashboard/BusinessInsights";
import TopCustomers from "@/components/dashboard/TopCustomers";

import SalesFunnel from "@/components/dashboard/SalesFunnel";
import ActivityTimeline from "@/components/dashboard/ActivityTimeline";
import NotificationPanel from "@/components/dashboard/NotificationPanel";

import FloatingAIAssistant from "@/components/dashboard/FloatingAIAssistant";
import { askDashboardAI } from "@/services/dashboardAI";


export default function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
  });

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="text-lg font-semibold animate-pulse">
          Loading Dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8 space-y-8">

      <DailyBrief
        revenueGrowth={data.revenueGrowth}
        followUps={7}
        highPriorityLead="Rahul Enterprises"
      />

      <KPIGrid data={data} />

      <div className="grid gap-6 xl:grid-cols-2">

        <RevenueChart
          data={data.monthlyRevenue}
        />

       <SalesFunnel
  data={data.statusCounts}
/>

      </div>

      <div className="grid gap-6 xl:grid-cols-2">

        <BusinessInsights
          data={data}
        />

        <TopCustomers
          customers={data.topCustomers}
        />
        <div className="grid gap-6 xl:grid-cols-2">
          <FloatingAIAssistant
  onAsk={askDashboardAI}
/>

    <ActivityTimeline />

    <NotificationPanel />

</div>

      </div>

    </div>
    
  );
}