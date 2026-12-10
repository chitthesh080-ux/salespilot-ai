"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", {
      method: "POST",
    });

    router.replace("/login");
    router.refresh();
  }

  return (
    <button
      onClick={logout}
      className="bg-red-600 text-white px-5 py-2 rounded-lg"
    >
      Logout
    </button>
  );
}