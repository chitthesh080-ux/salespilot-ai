"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { register } from "@/services/auth";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  async function handleRegister() {
    try {
      setLoading(true);

      await register(form);

      alert("Registration Successful");

      router.push("/login");

    } catch (err: any) {
      alert(
        err?.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md shadow-2xl">

      <CardHeader>

        <CardTitle className="text-3xl">
          Create Account
        </CardTitle>

      </CardHeader>

      <CardContent className="space-y-5">

        <Input
          placeholder="Full Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <Input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <Input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <Button
          className="w-full"
          disabled={loading}
          onClick={handleRegister}
        >
          {loading
            ? "Creating..."
            : "Create Account"}
        </Button>

      </CardContent>

    </Card>
  );
}