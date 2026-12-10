"use client";

import {
  Mail,
  Phone,
  Calendar,
  Bot,
  CheckCircle,
} from "lucide-react";

const activities = [
  {
    icon: Bot,
    title: "AI generated proposal",
    time: "10 mins ago",
    color: "bg-violet-500",
  },
  {
    icon: Mail,
    title: "Follow-up email sent",
    time: "28 mins ago",
    color: "bg-blue-500",
  },
  {
    icon: Phone,
    title: "Call completed with Rahul Enterprises",
    time: "1 hour ago",
    color: "bg-green-500",
  },
  {
    icon: Calendar,
    title: "Meeting scheduled",
    time: "2 hours ago",
    color: "bg-orange-500",
  },
  {
    icon: CheckCircle,
    title: "Deal marked as Won",
    time: "Yesterday",
    color: "bg-emerald-500",
  },
];

export default function ActivityTimeline() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold">
          Recent Activity
        </h2>

        <button className="text-sm font-semibold text-blue-600 hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-6">

        {activities.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">

                <div
                  className={`${item.color} rounded-full p-2 text-white`}
                >
                  <Icon size={18} />
                </div>

                {index !== activities.length - 1 && (
                  <div className="mt-2 h-10 w-[2px] bg-slate-200" />
                )}

              </div>

              <div className="flex-1">

                <h3 className="font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-500">
                  {item.time}
                </p>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}