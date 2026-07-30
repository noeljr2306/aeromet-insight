import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function TopNavbar() {
  return (
    <header className="mb-6 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-sm text-slate-500">
          Aviation Weather Decision Support
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Input placeholder="Search..." className="w-72" />

        <Bell className="cursor-pointer" />
      </div>
    </header>
  );
}
