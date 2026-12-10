"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { getCustomers } from "@/services/customer";
import { getUnread } from "@/services/unread";
import { getLeadStatus } from "@/lib/leadScore";

import DeleteCustomerButton from "./DeleteCustomerButton";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

import {
  Search,
  Phone,
  Mail,
  MessageCircle,
  Eye,
  Building2,
} from "lucide-react";

interface Customer {
  _id: string;
  name: string;
  company: string;
  email: string;
  phone?: string;
  budget?: number;
  status: string;
  leadScore: number;
}

export default function CustomerTable() {
  const [search, setSearch] = useState("");

  const {
    data: customers = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["customers"],
    queryFn: getCustomers,
  });

  const { data: unread = [] } = useQuery({
    queryKey: ["unread"],
    queryFn: getUnread,
    refetchInterval: 2000,
  });

  const filtered = useMemo(() => {
    return customers.filter((c: Customer) =>
      `${c.name} ${c.company} ${c.email}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [customers, search]);

  if (isLoading)
    return (
      <div className="py-20 text-center">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="py-20 text-center">
        Failed to load customers.
      </div>
    );

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div className="relative w-96">

          <Search
            className="absolute left-3 top-3.5 text-slate-400"
            size={18}
          />

          <Input
            placeholder="Search customers..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="pl-10 h-11"
          />

        </div>

      </div>

      <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-50">

            <tr className="border-b">

              <th className="px-6 py-4 text-left">
                Customer
              </th>

              <th className="text-left">
                Company
              </th>

              <th className="text-left">
                Status
              </th>

              <th className="text-left">
                Lead Score
              </th>

              <th className="text-left">
                Budget
              </th>

              <th className="text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="py-16 text-center"
                >
                  No customers found.
                </td>
              </tr>
            )}

            {filtered.map(
              (customer: Customer) => {
                const unreadCount =
                  unread.find(
                    (u: any) =>
                      u._id === customer._id
                  )?.count || 0;

                const lead =
                  getLeadStatus(
                    customer.leadScore
                  );

                return (
                  <tr
                    key={customer._id}
                    className="border-b transition hover:bg-slate-50"
                  >

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-4">

                        <img
                          src={`https://ui-avatars.com/api/?background=2563eb&color=fff&name=${encodeURIComponent(
                            customer.name
                          )}`}
                          className="h-12 w-12 rounded-full"
                          alt={customer.name}
                        />

                        <div>

                          <div className="flex items-center gap-2">

                            <h3 className="font-semibold">
                              {customer.name}
                            </h3>

                            {unreadCount >
                              0 && (
                              <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                                {
                                  unreadCount
                                }
                              </span>
                            )}

                          </div>

                          <p className="text-sm text-slate-500">
                            {customer.email}
                          </p>

                        </div>

                      </div>

                    </td>

                    <td>

                      <div className="flex items-center gap-2">

                        <Building2
                          size={16}
                          className="text-slate-400"
                        />

                        {customer.company ||
                          "-"}

                      </div>

                    </td>

                    <td>

                      <Badge>
                        {customer.status}
                      </Badge>

                    </td>

                    <td className="w-56">

                      <div className="space-y-2">

                        <div className="flex justify-between">

                          <span className="text-sm font-medium">
                            {
                              customer.leadScore
                            }
                            %
                          </span>

                          <span
                            className={`text-xs ${lead.color}`}
                          >
                            {lead.text}
                          </span>

                        </div>

                        <div className="h-2 rounded-full bg-slate-200">

                          <div
                            className="h-2 rounded-full bg-blue-600"
                            style={{
                              width: `${customer.leadScore}%`,
                            }}
                          />

                        </div>

                      </div>

                    </td>

                    <td className="font-semibold">

                      ₹
                      {(
                        customer.budget ??
                        0
                      ).toLocaleString()}

                    </td>

                    <td>

                      <div className="flex justify-center gap-2">

                        <Link
                          href={`/customers/${customer._id}`}
                        >
                          <Button
                            size="icon"
                            variant="outline"
                          >
                            <Eye size={16} />
                          </Button>
                        </Link>

                        <Button
                          size="icon"
                          variant="outline"
                        >
                          <Phone size={16} />
                        </Button>

                        <Button
                          size="icon"
                          variant="outline"
                        >
                          <Mail size={16} />
                        </Button>

                        <Button
                          size="icon"
                          variant="outline"
                        >
                          <MessageCircle
                            size={16}
                          />
                        </Button>

                        <DeleteCustomerButton
                          id={customer._id}
                        />

                      </div>

                    </td>

                  </tr>
                );
              }
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}