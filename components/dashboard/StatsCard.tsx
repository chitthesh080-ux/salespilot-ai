import { Card, CardContent } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string;
  subtitle: string;
}

export default function StatsCard({
  title,
  value,
  subtitle,
}: StatsCardProps) {
  return (
    <Card className="rounded-2xl shadow-md hover:shadow-xl transition-all">
      <CardContent className="p-6">

        <p className="text-gray-500 text-sm">
          {title}
        </p>

        <h2 className="text-3xl font-bold mt-2">
          {value}
        </h2>

        <p className="text-green-600 mt-2">
          {subtitle}
        </p>

      </CardContent>
    </Card>
  );
}