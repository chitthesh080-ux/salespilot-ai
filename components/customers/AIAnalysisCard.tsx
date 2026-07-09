interface Props {
  data: {
    summary: string;
    leadScore: number;
    sentiment: string;
    buyingIntent: string;
    objections: string[];
    missingInfo: string[];
    nextAction: string;
    probability: number;
    followUp: string;
    reply: string;
  };
}

export default function AIAnalysisCard({ data }: Props) {
  const leadColor =
    data.leadScore >= 80
      ? "bg-green-500"
      : data.leadScore >= 60
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

      {/* Summary */}
      <div className="border rounded-xl p-5 shadow-sm">
        <h2 className="text-lg font-bold mb-3">📝 Summary</h2>
        <p>{data.summary}</p>
      </div>

      {/* Lead Score */}
      <div className="border rounded-xl p-5 shadow-sm">
        <h2 className="text-lg font-bold mb-3">⭐ Lead Score</h2>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`${leadColor} h-3 rounded-full`}
            style={{ width: `${data.leadScore}%` }}
          />
        </div>

        <p className="mt-3 text-xl font-bold">
          {data.leadScore}/100
        </p>

        <p className="mt-1">
          {data.leadScore >= 80
            ? "🔥 Hot Lead"
            : data.leadScore >= 60
            ? "🟡 Warm Lead"
            : "🔴 Cold Lead"}
        </p>
      </div>

      {/* Sentiment */}
      <div className="border rounded-xl p-5 shadow-sm">
        <h2 className="text-lg font-bold mb-3">😊 Sentiment</h2>
        <p>{data.sentiment}</p>
      </div>

      {/* Buying Intent */}
      <div className="border rounded-xl p-5 shadow-sm">
        <h2 className="text-lg font-bold mb-3">🎯 Buying Intent</h2>
        <p>{data.buyingIntent}</p>
      </div>

      {/* Objections */}
      <div className="border rounded-xl p-5 shadow-sm">
        <h2 className="text-lg font-bold mb-3">⚠️ Customer Objections</h2>

        {data.objections?.length ? (
          <ul className="list-disc pl-5 space-y-1">
            {data.objections.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>No objections detected.</p>
        )}
      </div>

      {/* Missing Information */}
      <div className="border rounded-xl p-5 shadow-sm">
        <h2 className="text-lg font-bold mb-3">
          ❓ Missing Information
        </h2>

        {data.missingInfo?.length ? (
          <ul className="list-disc pl-5 space-y-1">
            {data.missingInfo.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>No missing information.</p>
        )}
      </div>

      {/* Closing Probability */}
      <div className="border rounded-xl p-5 shadow-sm">
        <h2 className="text-lg font-bold mb-3">
          📈 Closing Probability
        </h2>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-600 h-3 rounded-full"
            style={{ width: `${data.probability}%` }}
          />
        </div>

        <p className="mt-3 text-xl font-bold">
          {data.probability}%
        </p>
      </div>

      {/* Next Best Action */}
      <div className="border rounded-xl p-5 shadow-sm">
        <h2 className="text-lg font-bold mb-3">
          ⭐ Next Best Action
        </h2>

        <p>{data.nextAction}</p>
      </div>

      {/* Follow Up */}
      <div className="border rounded-xl p-5 shadow-sm lg:col-span-2">
        <h2 className="text-lg font-bold mb-3">
          📅 Follow-Up Recommendation
        </h2>

        <p>{data.followUp}</p>
      </div>

      {/* Suggested Reply */}
      <div className="border rounded-xl p-5 shadow-sm lg:col-span-2">
        <h2 className="text-lg font-bold mb-3">
          ✉️ AI Suggested Reply
        </h2>

        <div className="bg-gray-100 rounded-lg p-4 whitespace-pre-wrap">
          {data.reply}
        </div>

        <button
          onClick={() => navigator.clipboard.writeText(data.reply)}
          className="mt-4 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
        >
          📋 Copy Reply
        </button>
      </div>

    </div>
  );
}