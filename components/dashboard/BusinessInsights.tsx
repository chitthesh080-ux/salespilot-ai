interface Props {
  data: any;
}

export default function BusinessInsights({
  data,
}: Props) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="text-2xl font-bold mb-5">
        🤖 AI Business Insights
      </h2>

      <div className="space-y-4">

        <div className="rounded-lg bg-blue-50 p-4">
          <p>
            📈 Revenue Growth:
            <span className="font-bold ml-2">
              {data.revenueGrowth}%
            </span>
          </p>
        </div>

        <div className="rounded-lg bg-green-50 p-4">
          <p>
            🎯 Conversion Rate:
            <span className="font-bold ml-2">
              {data.conversionRate}%
            </span>
          </p>
        </div>

        <div className="rounded-lg bg-yellow-50 p-4">
          <p>
            ✅ Won Deals:
            <span className="font-bold ml-2">
              {data.wonDeals}
            </span>
          </p>
        </div>

        <div className="rounded-lg bg-red-50 p-4">
          <p>
            ❌ Lost Deals:
            <span className="font-bold ml-2">
              {data.lostDeals}
            </span>
          </p>
        </div>

      </div>

    </div>
  );
}