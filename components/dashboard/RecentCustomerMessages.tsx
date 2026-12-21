"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, MessageCircle } from "lucide-react";

import { getRecentCustomerMessages } from "@/services/recentCustomerMessages";

export default function RecentCustomerMessages() {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["recent-customer-messages"],
    queryFn: getRecentCustomerMessages,
    refetchInterval: 15000,
  });

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Customer messages</h2>
          <p className="mt-1 text-sm text-slate-500">Latest messages from your customers</p>
        </div>
        <Link
          href="/conversations"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Open inbox <ArrowRight size={16} />
        </Link>
      </div>

      {isLoading ? (
        <p className="py-8 text-center text-sm text-slate-500">Loading messages...</p>
      ) : isError ? (
        <p className="py-8 text-center text-sm text-red-600">
          Could not load customer messages.
        </p>
      ) : data.length === 0 ? (
        <div className="flex flex-col items-center py-8 text-center">
          <MessageCircle className="mb-3 text-slate-300" size={30} />
          <p className="font-medium text-slate-700">No customer messages yet</p>
          <p className="mt-1 text-sm text-slate-500">
            New messages will appear here.
          </p>
        </div>
      ) : (
        <ul className="divide-y">
          {data.map((message) => (
            <li key={message._id}>
              <Link
                href={`/conversations?customerId=${message.customerId}`}
                className="block rounded-lg px-2 py-4 transition hover:bg-slate-50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900">
                      {message.customerName}
                      {message.customerCompany ? ` · ${message.customerCompany}` : ""}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                      {message.message}
                    </p>
                  </div>
                  <time className="shrink-0 text-xs text-slate-500">
                    {new Date(message.createdAt).toLocaleDateString()}
                  </time>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
