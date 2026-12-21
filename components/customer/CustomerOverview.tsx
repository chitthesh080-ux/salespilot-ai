"use client";

interface Props {
  customer: {
    name?: string;
    company?: string;
    status?: string;
    leadScore?: number;
  };
}

export default function CustomerOverview({ customer }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="font-bold">
          Customer
        </h2>

        <p className="mt-2">
          {customer.name}
        </p>
      </div>

      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="font-bold">
          Company
        </h2>

        <p className="mt-2">
          {customer.company || "-"}
        </p>
      </div>

      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="font-bold">
          Deal Status
        </h2>

        <p className="mt-2 text-green-600">
          {customer.status}
        </p>
      </div>

      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="font-bold">
          Lead Score
        </h2>

        <p className="mt-2">
          {customer.leadScore}/100
        </p>
      </div>

    </div>
  );
}