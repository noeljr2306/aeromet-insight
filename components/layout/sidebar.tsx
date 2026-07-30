"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/constants/navigation";
import clsx from "clsx";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex h-screen w-72 flex-col border-r bg-white">
      {/* Logo */}
      <div className="border-b p-6">
        <h1 className="text-2xl font-bold">AeroMet Insight</h1>

        <p className="text-sm text-slate-500">DNAA Operations</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-4">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 rounded-xl px-4 py-3 transition-all",
                pathname === item.href
                  ? "bg-slate-900 text-white"
                  : "hover:bg-slate-100",
              )}
            >
              <Icon size={20} />
              {item.title}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="border-t p-4">
        <div className="rounded-xl bg-slate-100 p-4">
          <h3 className="font-semibold">Noel</h3>

          <p className="text-sm text-slate-500">Meteorologist</p>
        </div>
      </div>
    </aside>
  );
}
