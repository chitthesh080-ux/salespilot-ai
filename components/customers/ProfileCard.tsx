"use client";

import { useQuery } from "@tanstack/react-query";
import { getCustomer } from "@/services/customer";
import { getLeadStatus } from "@/lib/leadScore";
export default function ProfileCard({
  id,
}: {
  id: string;
}) {
  const { data, isLoading } = useQuery({
    queryKey: ["customer", id],
    queryFn: () => getCustomer(id),
  });

  if (isLoading) return <p>Loading...</p>;
const lead = getLeadStatus(data.leadScore);
  return (
    <div className="border rounded-xl p-6">

      <h2 className="text-3xl font-bold">
        {data.name}
      </h2>

      <p>{data.company}</p>

      <p>{data.email}</p>

      <p>{data.phone}</p>

      <p>Status : {data.status}</p>

      <div className="mt-2">
  <p>Lead Score: {data.leadScore}</p>

  <p className={lead.color}>
    {lead.text}
  </p>
</div>

      <p>Budget : ₹{data.budget}</p>

    </div>
  );
}