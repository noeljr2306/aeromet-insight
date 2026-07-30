"use client";

import { Bell, Menu, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { UTCClock } from "./utc-clock";
import { UserMenu } from "./user-menu";

export function TopNavbar() {
  return (
    <header className="mb-8 flex items-center justify-between gap-4">
      {/* Mobile button */}
      <Button variant="ghost" size="icon" className="lg:hidden">
        <Menu />
      </Button>

      {/* Search */}
      <div className="relative hidden flex-1 md:block">
        <Search className="absolute left-3 top-3 text-slate-400" size={18} />

        <Input placeholder="Search weather data..." className="pl-10" />
      </div>

      <div className="flex items-center gap-4">
        <UTCClock />

        <Button variant="ghost" size="icon">
          <Bell />
        </Button>

        <UserMenu />
      </div>
    </header>
  );
}
