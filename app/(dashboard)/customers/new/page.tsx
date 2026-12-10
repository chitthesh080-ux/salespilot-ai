"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import {
  User,
  Mail,
  Phone,
  Building2,
  Briefcase,
  IndianRupee,
  Lock,
  FileText,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NewCustomerPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    company: "",
    industry: "",
    budget: "",
    notes: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function generatePassword() {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%";

    let password = "";

    for (let i = 0; i < 10; i++) {
      password +=
        chars[Math.floor(Math.random() * chars.length)];
    }

    setForm((prev) => ({
      ...prev,
      password,
    }));
  }

  async function handleCreate() {
    if (
      !form.name ||
      !form.email ||
      !form.password
    ) {
      alert(
        "Name, Email and Password are required."
      );
      return;
    }

    try {
      setLoading(true);

      await axios.post("/api/customers", {
        ...form,
        budget: Number(form.budget),
      });

      alert("Customer created successfully!");

      router.push("/customers");
      router.refresh();

    } catch (err: any) {
      alert(
        err?.response?.data?.message ||
          "Failed to create customer."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-8">

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Add New Customer
        </h1>

        <p className="text-gray-500 mt-2">
          Create a CRM customer and login account.
        </p>

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Left */}

        <div className="space-y-5">

          <div className="relative">

            <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

            <Input
              name="name"
              placeholder="Customer Name"
              className="pl-10"
              value={form.name}
              onChange={handleChange}
            />

          </div>

          <div className="relative">

            <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

            <Input
              type="email"
              name="email"
              placeholder="Email"
              className="pl-10"
              value={form.email}
              onChange={handleChange}
            />

          </div>

          <div className="relative flex gap-3">

            <div className="relative flex-1">

              <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

              <Input
                type="text"
                name="password"
                placeholder="Temporary Password"
                className="pl-10"
                value={form.password}
                onChange={handleChange}
              />

            </div>

            <Button
              type="button"
              variant="outline"
              onClick={generatePassword}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Generate
            </Button>

          </div>

          <div className="relative">

            <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

            <Input
              name="phone"
              placeholder="Phone"
              className="pl-10"
              value={form.phone}
              onChange={handleChange}
            />

          </div>

        </div>

        {/* Right */}

        <div className="space-y-5">

          <div className="relative">

            <Building2 className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

            <Input
              name="company"
              placeholder="Company"
              className="pl-10"
              value={form.company}
              onChange={handleChange}
            />

          </div>

          <div className="relative">

            <Briefcase className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

            <Input
              name="industry"
              placeholder="Industry"
              className="pl-10"
              value={form.industry}
              onChange={handleChange}
            />

          </div>

          <div className="relative">

            <IndianRupee className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

            <Input
              type="number"
              name="budget"
              placeholder="Budget"
              className="pl-10"
              value={form.budget}
              onChange={handleChange}
            />

          </div>

          <div className="relative">

            <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

            <textarea
              name="notes"
              rows={5}
              placeholder="Notes"
              className="w-full border rounded-xl p-3 pl-10 resize-none"
              value={form.notes}
              onChange={handleChange}
            />

          </div>

        </div>

      </div>

      <div className="mt-8 flex justify-end">

        <Button
          onClick={handleCreate}
          disabled={loading}
          className="px-8"
        >
          {loading
            ? "Creating..."
            : "Create Customer"}
        </Button>

      </div>

    </div>
  );
}