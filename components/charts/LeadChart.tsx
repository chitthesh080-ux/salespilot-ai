"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

const data = [
  { name: "Hot", value: 35 },
  { name: "Warm", value: 45 },
  { name: "Cold", value: 20 },
];

const COLORS = [
  "#16a34a",
  "#eab308",
  "#dc2626",
];

export default function LeadChart() {
  return (
    <PieChart width={350} height={300}>
      <Pie
        data={data}
        dataKey="value"
        outerRadius={100}
      >
        {data.map((_, index) => (
          <Cell
            key={index}
            fill={COLORS[index]}
          />
        ))}
      </Pie>

      <Tooltip />
    </PieChart>
  );
}