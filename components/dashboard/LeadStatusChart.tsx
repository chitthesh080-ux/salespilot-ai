"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

interface Props {
  data: any;
}

const COLORS = [
  "#2563eb",
  "#22c55e",
  "#eab308",
  "#f97316",
  "#10b981",
  "#ef4444",
];

export default function LeadStatusChart({
  data,
}: Props) {
  const chart = Object.entries(data).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="text-xl font-bold mb-5">
        Lead Distribution
      </h2>

      <ResponsiveContainer
        width="100%"
        height={320}
      >
        <PieChart>

          <Pie
            data={chart}
            dataKey="value"
            nameKey="name"
            outerRadius={110}
            label
          >

            {chart.map((_, index) => (

              <Cell
                key={index}
                fill={
                  COLORS[
                    index % COLORS.length
                  ]
                }
              />

            ))}

          </Pie>

          <Tooltip />

        </PieChart>
      </ResponsiveContainer>

    </div>
  );
}