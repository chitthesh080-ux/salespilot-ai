import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-8">

      <h2 className="text-xl font-semibold">
        Dashboard
      </h2>

      <div className="flex items-center gap-5">

        <Search className="cursor-pointer"/>

        <Bell className="cursor-pointer"/>

        <div className="w-10 h-10 rounded-full bg-slate-300"/>

      </div>

    </header>
  );
}