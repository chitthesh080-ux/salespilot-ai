"use client";

import {
  IndianRupee,
  Users,
  Target,
  Trophy,
} from "lucide-react";

import KPIStatCard from "./KPIStatCard";

interface Props {
  data: any;
}

export default function KPIGrid({
  data,
}: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <KPIStatCard
        title="Revenue"
        value={data.totalRevenue}
        prefix="₹"
        change={18}
        icon={<IndianRupee size={28} />}
      />

      <KPIStatCard
        title="Customers"
        value={data.totalCustomers}
        change={12}
        icon={<Users size={28} />}
      />

      <KPIStatCard
        title="Active Leads"
        value={data.activeLeads}
        change={9}
        icon={<Target size={28} />}
      />

      <KPIStatCard
        title="Won Deals"
        value={data.wonDeals}
        change={15}
        icon={<Trophy size={28} />}
      />

    </div>
  );
}