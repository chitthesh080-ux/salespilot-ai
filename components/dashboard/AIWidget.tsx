import { Card } from "@/components/ui/card";

export default function AIWidget() {
  return (
    <Card className="p-6">

      <h2 className="text-xl font-bold">

        Today's AI Recommendations

      </h2>

      <ul className="mt-4 space-y-3">

        <li>
          🔥 Follow up with Emma today.
        </li>

        <li>
          📞 John requested pricing.
        </li>

        <li>
          ⭐ David has a 91 Lead Score.
        </li>

      </ul>

    </Card>
  );
}