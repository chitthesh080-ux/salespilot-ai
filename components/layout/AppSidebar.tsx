"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  LayoutDashboard,
  Users,
  MessageCircle,
  BarChart3,
  Bot,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
  Bell,
  CalendarDays,
  GitBranch,
} from "lucide-react";

const menu = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Customers",
    href: "/customers",
    icon: Users,
  },
  {
    name: "Conversations",
    href: "/conversations",
    icon: MessageCircle,
    badge: 5,
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    name: "AI Assistant",
    href: "/ai-assistant",
    icon: Bot,
  },
  {
    name: "Meetings",
    href: "/meetings",
    icon: CalendarDays,
  },
  {
    name: "Pipeline",
    href: "/pipeline",
    icon: GitBranch,
  }
];

export default function AppSidebar() {
  const pathname = usePathname();

  const [collapsed, setCollapsed] =
    useState(false);

  return (
    <aside
      className={`sticky top-0 h-screen border-r bg-white transition-all duration-300 ${
        collapsed ? "w-24" : "w-72"
      }`}
    >
      <div className="flex h-full flex-col">

        <div className="flex items-center justify-between border-b p-6">

          {!collapsed && (
            <div>

              <h1 className="text-2xl font-bold">
                SalesPilot
              </h1>

              <p className="text-xs text-slate-500">
                AI CRM Platform
              </p>

            </div>
          )}

          <button
            onClick={() =>
              setCollapsed(!collapsed)
            }
            className="rounded-lg border p-2"
          >
            {collapsed ? (
              <ChevronRight />
            ) : (
              <ChevronLeft />
            )}
          </button>

        </div>

        <nav className="flex-1 space-y-2 p-4">

          {menu.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center justify-between rounded-xl px-4 py-3 transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-lg"
                    : "hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center gap-4">

                  <Icon size={22} />

                  {!collapsed && (
                    <span className="font-medium">
                      {item.name}
                    </span>
                  )}

                </div>

                {!collapsed &&
                  item.badge && (
                    <span className="rounded-full bg-red-500 px-2 py-1 text-xs text-white">
                      {item.badge}
                    </span>
                  )}
              </Link>
            );
          })}

        </nav>

        <div className="border-t p-4">

          <Link
            href="/notifications"
            className="mb-2 flex items-center gap-4 rounded-xl p-3 hover:bg-slate-100"
          >
            <Bell />

            {!collapsed && (
              <>
                Notifications

                <span className="ml-auto rounded-full bg-red-500 px-2 py-1 text-xs text-white">
                  3
                </span>
              </>
            )}
          </Link>

          <Link
            href="/profile"
            className="mb-2 flex items-center gap-4 rounded-xl p-3 hover:bg-slate-100"
          >
            <User />

            {!collapsed && "Profile"}
          </Link>
          

          <Link
            href="/settings"
            className="flex items-center gap-4 rounded-xl p-3 hover:bg-slate-100"
          >
            <Settings />

            {!collapsed && "Settings"}
          </Link>

        </div>

        {!collapsed && (
          <div className="border-t p-5">

            <div className="flex items-center gap-3">

              <img
                src="https://ui-avatars.com/api/?name=Sales+User"
                className="h-12 w-12 rounded-full"
              />

              <div>

                <h3 className="font-semibold">
                  Sales Manager
                </h3>

                <p className="text-xs text-slate-500">
                  Online
                </p>

              </div>

            </div>

          </div>
        )}

      </div>

    </aside>
  );
}