import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Bot } from "lucide-react";

const insights = [
  "5 customers need follow-up today.",
  "Revenue increased by 18% this month.",
  "Emma has an 89% purchase probability.",
  "John hasn't replied for 6 days.",
];

export default function AIInsights() {
  return (
    <Card className="rounded-2xl shadow-md">
      <CardHeader className="flex flex-row items-center gap-3">
        <Bot className="text-blue-600" />
        <h2 className="text-xl font-semibold">
          AI Daily Brief
        </h2>
      </CardHeader>

      <CardContent>
        <ul className="space-y-3">
          {insights.map((item) => (
            <li
              key={item}
              className="border-l-4 border-blue-600 pl-3"
            >
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}