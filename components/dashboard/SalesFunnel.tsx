"use client";

import {
  Funnel,
  UserCheck,
  FileText,
  Handshake,
  Trophy,
} from "lucide-react";

interface Props {
  data: {
    Lead: number;
    Qualified: number;
    Proposal: number;
    Negotiation: number;
    Won: number;
  };
}

const stages = [
  {
    key: "Lead",
    icon: Funnel,
    color: "bg-blue-500",
  },
  {
    key: "Qualified",
    icon: UserCheck,
    color: "bg-cyan-500",
  },
  {
    key: "Proposal",
    icon: FileText,
    color: "bg-yellow-500",
  },
  {
    key: "Negotiation",
    icon: Handshake,
    color: "bg-orange-500",
  },
  {
    key: "Won",
    icon: Trophy,
    color: "bg-green-500",
  },
];

export default function SalesFunnel({
  data,
}: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-xl font-bold">
        Sales Funnel
      </h2>

      <div className="space-y-5">

        {stages.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <div key={stage.key}>

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div
                    className={`${stage.color} rounded-lg p-2 text-white`}
                  >
                    <Icon size={18} />
                  </div>

                  <span className="font-medium">
                    {stage.key}
                  </span>

                </div>

                <span className="font-bold text-lg">
                  {data[
                    stage.key as keyof typeof data
                  ]}
                </span>

              </div>

              {index !== stages.length - 1 && (
                <div className="ml-5 mt-2 h-8 w-1 rounded-full bg-slate-200" />
              )}

            </div>
          );
        })}

      </div>

    </div>
  );
}