"use client";

import { useQuery } from "@tanstack/react-query";

import { getCustomerDashboard } from "@/services/customerDashboard";

import CustomerOverview from "@/components/customer/CustomerOverview";
import CustomerStatus from "@/components/customer/CustomerStatus";
import CustomerMeetings from "@/components/customer/CustomerMeetings";
import CustomerQuotation from "@/components/customer/CustomerQuotation";
import CustomerRecentConversation from "@/components/customer/CustomerRecentConversation";
import CustomerAI from "@/components/customer/CustomerAI";

export default function CustomerDashboard() {
  const {
    data: customer,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["customer-dashboard"],
    queryFn: getCustomerDashboard,
  });

  if (isLoading) {
    return (
      <div className="grid min-h-[70vh] place-items-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
      </div>
    );
  }

  if (isError || !customer) {
    return (
      <div className="grid min-h-[70vh] place-items-center p-4">
        <div className="rounded-2xl border bg-white px-8 py-6 text-center">
          <h1 className="font-semibold text-slate-900">Customer dashboard unavailable</h1>
          <p className="mt-1 text-sm text-slate-500">Please refresh and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <CustomerOverview customer={customer} />

      <div className="grid gap-6 lg:grid-cols-2">
        <CustomerStatus customer={customer} />
        <CustomerQuotation customer={customer} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CustomerMeetings customer={customer} />
        <CustomerRecentConversation customer={customer} />
      </div>

      <CustomerAI customer={customer} />

    </div>
  );
}