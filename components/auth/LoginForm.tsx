"use client";

import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { login } from "@/services/auth";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const res = await login({
        email,
        password,
      });

      if (!res.success) {
        throw new Error("Login failed");
      }

      // Redirect based on user role
      if (res.user.role === "sales") {
        router.replace("/dashboard");
      } else if (res.user.role === "customer") {
        router.replace("/customer-dashboard");
      } else if (res.user.role === "admin") {
        router.replace("/admin");
      }

      router.refresh();

    } catch (err: any) {
      console.error(err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (e.key === "Enter") {
      handleLogin();
    }
  }

  return (
    <Card className="w-full max-w-md rounded-2xl shadow-2xl border">

      <CardHeader className="space-y-2 text-center">

        <CardTitle className="text-3xl font-bold">
          SalesPilot AI
        </CardTitle>

        <p className="text-muted-foreground">
          Sign in to continue
        </p>

      </CardHeader>

      <CardContent className="space-y-5">

        {error && (
          <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="relative">

          <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

          <Input
            type="email"
            placeholder="Email"
            className="pl-10"
            value={email}
            disabled={loading}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
          />

        </div>

        <div className="relative">

          <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="pl-10 pr-10"
            value={password}
            disabled={loading}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button
            type="button"
            className="absolute right-3 top-3 text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>

        </div>

        <Button
          className="w-full"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing In...
            </div>
          ) : (
            "Login"
          )}
        </Button>

        <div className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => router.push("/register")}
            className="font-semibold text-blue-600 hover:underline"
          >
            Register
          </button>
        </div>

      </CardContent>

    </Card>
  );
}