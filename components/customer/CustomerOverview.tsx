"use client";

import { useQuery } from "@tanstack/react-query";
import { getCustomerDashboard } from "@/services/customerDashboard";

export default function CustomerOverview() {
  const { data, isLoading } = useQuery({
    queryKey: ["customer-dashboard"],
    queryFn: getCustomerDashboard,
  });

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="grid md:grid-cols-4 gap-6">

      <div className="border rounded-xl p-6">
        <h2 className="font-bold">
          Customer
        </h2>

        <p className="mt-2">
          {data.name}
        </p>
      </div>

      <div className="border rounded-xl p-6">
        <h2 className="font-bold">
          Company
        </h2>

        <p className="mt-2">
          {data.company || "-"}
        </p>
      </div>

      <div className="border rounded-xl p-6">
        <h2 className="font-bold">
          Deal Status
        </h2>

        <p className="mt-2 text-green-600">
          {data.status}
        </p>
      </div>

      <div className="border rounded-xl p-6">
        <h2 className="font-bold">
          Lead Score
        </h2>

        <p className="mt-2">
          {data.leadScore}/100
        </p>
      </div>

    </div>
  );
}