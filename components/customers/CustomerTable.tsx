"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { getCustomers } from "@/services/customer";
import { getLeadStatus } from "@/lib/leadScore";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";

import DeleteCustomerButton from "./DeleteCustomerButton";

interface Customer {
  _id: string;
  name: string;
  company: string;
  email: string;
  status: string;
  leadScore: number;
}

export default function CustomerTable() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["customers"],
    queryFn: getCustomers,
  });

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>Something went wrong.</p>;

  return (
    <div className="rounded-xl border bg-white mt-6 overflow-hidden">
      <Table>

        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Lead Score</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>

          {data?.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={6}
                className="text-center py-10"
              >
                No customers found.
              </TableCell>
            </TableRow>
          )}

          {data?.map((customer: Customer) => {
            const lead = getLeadStatus(customer.leadScore);

            return (
              <TableRow key={customer._id}>

                <TableCell>{customer.name}</TableCell>

                <TableCell>{customer.company}</TableCell>

                <TableCell>{customer.email}</TableCell>

                <TableCell>
                  <Badge>{customer.status}</Badge>
                </TableCell>

                <TableCell>
                  <div>
                    <p className="font-semibold">
                      {customer.leadScore}
                    </p>

                    <p className={lead.color}>
                      {lead.text}
                    </p>
                  </div>
                </TableCell>

                <TableCell>

                  <div className="flex gap-2">

                    <Link href={`/customers/${customer._id}`}>
                      <Button size="sm">
                        View
                      </Button>
                    </Link>

                    <Link href={`/customers/${customer._id}/edit`}>
                      <Button
                        size="sm"
                        variant="secondary"
                      >
                        Edit
                      </Button>
                    </Link>

                    <DeleteCustomerButton
                      id={customer._id}
                    />

                  </div>

                </TableCell>

              </TableRow>
            );
          })}

        </TableBody>

      </Table>
    </div>
  );
}