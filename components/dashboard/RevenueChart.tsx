"use client";

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Card, CardContent, CardHeader } from "@/components/ui/card";

const data = [
  { month: "Jan", revenue: 20000 },
  { month: "Feb", revenue: 35000 },
  { month: "Mar", revenue: 28000 },
  { month: "Apr", revenue: 45000 },
  { month: "May", revenue: 60000 },
  { month: "Jun", revenue: 55000 },
];

export default function RevenueChart() {
  return (
    <Card className="rounded-2xl shadow-md">
      <CardHeader>
        <h2 className="text-xl font-semibold">
          Revenue Overview
        </h2>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}