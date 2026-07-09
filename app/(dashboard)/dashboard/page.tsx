import Sidebar from "@/components/dashboard/Sidebar";
import Navbar from "@/components/dashboard/Navbar";
import StatsSection from "@/components/dashboard/StatsSection";
import RevenueChart from "@/components/dashboard/RevenueChart";
import AIInsights from "@/components/dashboard/AIInsights";
export default function DashboardPage() {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-slate-100 min-h-screen">

        <Navbar />

        <div className="p-8 space-y-8">

          <h1 className="text-4xl font-bold">
            Welcome Back 👋
          </h1>

          <StatsSection />
          <RevenueChart />
          <AIInsights />

        </div>

      </div>

    </div>
  );
}