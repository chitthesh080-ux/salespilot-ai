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
  } = useQuery({
    queryKey: ["customer-dashboard"],
    queryFn: getCustomerDashboard,
  });

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8">

      <CustomerOverview />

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