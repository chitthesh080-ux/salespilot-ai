"use client";

interface Props {
  customer?: {
    status?: string;
  };
}

export default function CustomerStatus({ customer }: Props) {
  const progress: Record<string, number> = {
    Lead: 20,
    Qualified: 40,
    Proposal: 60,
    Negotiation: 80,
    Won: 100,
    Lost: 0,
  };

  if (!customer) {
    return (
      <div className="rounded-xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-bold">
          Customer Status
        </h2>

        <p className="text-slate-500">
          Loading...
        </p>
      </div>
    );
  }

  const status = customer.status ?? "Lead";
  const percent = progress[status] ?? 0;

  return (
    <div className="rounded-xl border bg-white p-6">

      <h2 className="mb-6 text-xl font-bold">
        Customer Status
      </h2>

      <div className="mb-3 flex justify-between">

        <span>{status}</span>

        <span>{percent}%</span>

      </div>

      <div className="h-3 rounded-full bg-slate-200">

        <div
          className="h-3 rounded-full bg-blue-600 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />

      </div>

    </div>
  );
}