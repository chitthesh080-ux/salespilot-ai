"use client";

import {
  Bell,
  AlertTriangle,
  BadgeCheck,
  Wallet,
  UserPlus,
} from "lucide-react";

const notifications = [
  {
    icon: UserPlus,
    text: "New Lead Assigned",
    color: "text-blue-600",
  },
  {
    icon: Wallet,
    text: "Payment Received",
    color: "text-green-600",
  },
  {
    icon: BadgeCheck,
    text: "Proposal Approved",
    color: "text-emerald-600",
  },
  {
    icon: AlertTriangle,
    text: "Follow-up Overdue",
    color: "text-red-600",
  },
];

export default function NotificationPanel() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center gap-3">

        <Bell className="text-blue-600" />

        <h2 className="text-xl font-bold">
          Notifications
        </h2>

      </div>

      <div className="space-y-4">

        {notifications.map((n, i) => {
          const Icon = n.icon;

          return (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl border p-4 transition hover:bg-slate-50"
            >

              <Icon
                className={n.color}
                size={20}
              />

              <span className="font-medium">
                {n.text}
              </span>

            </div>
          );
        })}

      </div>

    </div>
  );
}