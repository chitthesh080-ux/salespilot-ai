"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCustomer } from "@/services/customer";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AddCustomerDialog() {
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    budget: "",
    notes: "",
  });

  const mutation = useMutation({
    mutationFn: createCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["customers"],
      });

      alert("Customer Added");

      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        industry: "",
        budget: "",
        notes: "",
      });
    },
  });

  return (
    <Dialog>
     <DialogTrigger
  render={<Button />}
>
  Add Customer
</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Customer</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">

          <Input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <Input
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <Input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <Input
            placeholder="Company"
            value={form.company}
            onChange={(e) =>
              setForm({ ...form, company: e.target.value })
            }
          />

          <Input
            placeholder="Industry"
            value={form.industry}
            onChange={(e) =>
              setForm({ ...form, industry: e.target.value })
            }
          />

          <Input
            placeholder="Budget"
            type="number"
            value={form.budget}
            onChange={(e) =>
              setForm({ ...form, budget: e.target.value })
            }
          />

          <Textarea
            placeholder="Notes"
            value={form.notes}
            onChange={(e) =>
              setForm({ ...form, notes: e.target.value })
            }
          />

          <Button
            className="w-full"
            onClick={() =>
              mutation.mutate({
                ...form,
                budget: Number(form.budget),
              })
            }
          >
            Save Customer
          </Button>

        </div>
      </DialogContent>
    </Dialog>
  );
}