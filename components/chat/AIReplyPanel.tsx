"use client";

import {
  Sparkles,
  TrendingUp,
  Smile,
  Target,
  TriangleAlert,
  CircleHelp,
  CheckCircle,
  Copy,
  Mail,
  MessageCircle,
} from "lucide-react";

interface Props {
  analysis: any;
}

export default function AIReplyPanel({
  analysis,
}: Props) {
  if (!analysis) {
    return (
      <div className="sticky top-6">

        <div className="rounded-2xl border bg-white shadow-sm p-6">

          <div className="flex items-center gap-3">

            <Sparkles className="text-blue-600" />

            <h2 className="text-2xl font-bold">
              AI Sales Copilot
            </h2>

          </div>

          <div className="mt-10 text-center text-gray-500">

            <Sparkles className="mx-auto h-12 w-12 mb-4 text-gray-400" />

            <p>
              Start a conversation to generate AI insights.
            </p>

          </div>

        </div>

      </div>
    );
  }

  return (
    <div className="sticky top-6">

      <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">

        {/* Header */}

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-5">

          <div className="flex items-center gap-3">

            <Sparkles />

            <div>

              <h2 className="text-xl font-bold">
                AI Sales Copilot
              </h2>

              <p className="text-blue-100 text-sm">
                Live Conversation Intelligence
              </p>

            </div>

          </div>

        </div>

        <div className="p-5 space-y-6">

          {/* Lead Score */}

          <div>

            <div className="flex items-center gap-2 mb-2">

              <TrendingUp className="text-green-600" size={18} />

              <span className="font-semibold">
                Lead Score
              </span>

            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">

              <div
                className="bg-green-600 h-3 rounded-full"
                style={{
                  width: `${analysis.leadScore || 0}%`,
                }}
              />

            </div>

            <p className="mt-2 font-bold text-lg">
              {analysis.leadScore || 0}/100
            </p>

          </div>

          {/* Sentiment */}

          <div>

            <div className="flex items-center gap-2 mb-2">

              <Smile
                className="text-yellow-500"
                size={18}
              />

              <span className="font-semibold">
                Sentiment
              </span>

            </div>

            <p>
              {analysis.sentiment}
            </p>

          </div>

          {/* Buying Intent */}

          <div>

            <div className="flex items-center gap-2 mb-2">

              <Target
                className="text-blue-600"
                size={18}
              />

              <span className="font-semibold">
                Buying Intent
              </span>

            </div>

            <p>
              {analysis.buyingIntent}
            </p>

          </div>

          {/* Objections */}

          <div>

            <div className="flex items-center gap-2 mb-2">

              <TriangleAlert
                className="text-red-500"
                size={18}
              />

              <span className="font-semibold">
                Objections
              </span>

            </div>

            {analysis.objections?.length ? (
              <ul className="list-disc ml-5 text-sm space-y-1">
                {analysis.objections.map(
                  (
                    item: string,
                    index: number
                  ) => (
                    <li key={index}>
                      {item}
                    </li>
                  )
                )}
              </ul>
            ) : (
              <p className="text-gray-500">
                None detected
              </p>
            )}

          </div>

          {/* Missing Info */}

          <div>

            <div className="flex items-center gap-2 mb-2">

              <CircleHelp
                className="text-orange-500"
                size={18}
              />

              <span className="font-semibold">
                Missing Information
              </span>

            </div>

            {analysis.missingInfo?.length ? (
              <ul className="list-disc ml-5 text-sm space-y-1">
                {analysis.missingInfo.map(
                  (
                    item: string,
                    index: number
                  ) => (
                    <li key={index}>
                      {item}
                    </li>
                  )
                )}
              </ul>
            ) : (
              <p className="text-gray-500">
                None
              </p>
            )}

          </div>

          {/* Next Action */}

          <div>

            <div className="flex items-center gap-2 mb-2">

              <CheckCircle
                className="text-green-600"
                size={18}
              />

              <span className="font-semibold">
                Next Best Action
              </span>

            </div>

            <p>
              {analysis.nextAction}
            </p>

          </div>

          {/* AI Reply */}

          <div>

            <h3 className="font-semibold mb-3">
              Suggested Reply
            </h3>

            <div className="rounded-xl bg-slate-100 p-4 text-sm whitespace-pre-wrap">

              {analysis.reply}

            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">

              <button
                onClick={() =>
                  navigator.clipboard.writeText(
                    analysis.reply || ""
                  )
                }
                className="rounded-lg border py-2 flex justify-center items-center gap-2 hover:bg-gray-100"
              >
                <Copy size={16} />
                Copy
              </button>

              <button
                className="rounded-lg bg-blue-600 text-white py-2 flex justify-center items-center gap-2 hover:bg-blue-700"
              >
                <Mail size={16} />
                Email
              </button>

              <button
                className="rounded-lg bg-green-600 text-white py-2 flex justify-center items-center gap-2 hover:bg-green-700"
              >
                <MessageCircle size={16} />
                WhatsApp
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}