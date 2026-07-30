import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { TopNavbar } from "@/components/layout/top-navbar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen">
      <Sidebar />

      <section className="flex-1 overflow-hidden bg-slate-50 p-4 sm:p-6">
        <TopNavbar />

        {children}
      </section>
    </main>
  );
}
