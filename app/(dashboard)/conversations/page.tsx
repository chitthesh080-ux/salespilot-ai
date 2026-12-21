"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MessageCircle, Search } from "lucide-react";

import ConversationSection from "@/components/customers/ConversationSection";
import { getCustomers } from "@/services/customer";

interface Customer {
  _id: string;
  name: string;
  email: string;
  company?: string;
  status?: string;
}

export default function ConversationsPage() {
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [search, setSearch] = useState("");
  const { data: customers = [], isLoading, isError } = useQuery<Customer[]>({
    queryKey: ["customers"],
    queryFn: getCustomers,
  });

  const filteredCustomers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    if (!normalizedSearch) return customers;

    return customers.filter((customer) =>
      [customer.name, customer.email, customer.company]
        .some((value) => value?.toLowerCase().includes(normalizedSearch))
    );
  }, [customers, search]);

  const requestedId = typeof window === "undefined"
    ? null
    : new URLSearchParams(window.location.search).get("customerId");
  const selectedCustomer =
    customers.find((customer) => customer._id === selectedCustomerId) ??
    customers.find((customer) => customer._id === requestedId) ??
    customers[0];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-600">Inbox</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-950">Customer conversations</h1>
      </div>

      <div className="grid min-h-[620px] gap-5 xl:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="overflow-hidden rounded-2xl border bg-white shadow-sm">
          <div className="border-b p-4">
            <h2 className="font-semibold text-slate-900">Customers</h2>
            <label className="relative mt-3 block">
              <Search
                aria-hidden="true"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={17}
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search customers"
                className="w-full rounded-lg border py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </label>
          </div>

          {isLoading ? (
            <p className="p-5 text-sm text-slate-500">Loading customers...</p>
          ) : isError ? (
            <p className="p-5 text-sm text-red-600">Could not load customers.</p>
          ) : customers.length === 0 ? (
            <div className="p-5 text-sm text-slate-500">No customers available.</div>
          ) : filteredCustomers.length === 0 ? (
            <div className="p-5 text-sm text-slate-500">No matching customers.</div>
          ) : (
            <ul className="max-h-[560px] overflow-y-auto p-2">
              {filteredCustomers.map((customer) => {
                const active = customer._id === selectedCustomer?._id;

                return (
                  <li key={customer._id}>
                    <button
                      type="button"
                      onClick={() => setSelectedCustomerId(customer._id)}
                      className={`w-full rounded-xl px-3 py-3 text-left transition ${
                        active
                          ? "bg-blue-50 text-blue-900"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="block truncate font-medium">{customer.name}</span>
                      <span className="mt-1 block truncate text-xs text-slate-500">
                        {customer.company || customer.email}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>

        {selectedCustomer ? (
          <ConversationSection
            key={selectedCustomer._id}
            customerId={selectedCustomer._id}
            customer={selectedCustomer}
          />
        ) : (
          <div className="grid place-items-center rounded-2xl border bg-white p-8 text-center shadow-sm">
            <div>
              <MessageCircle className="mx-auto mb-3 text-slate-300" size={36} />
              <p className="font-medium text-slate-700">
                {isLoading ? "Loading inbox..." : "Select a customer to view messages"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
