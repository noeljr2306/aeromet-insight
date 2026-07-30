"use client";

import Link from "next/link";

import { Plus, TriangleAlert, FileText, Map } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function QuickActions() {
  return (
    <div className="rounded-xl border bg-background p-6">
      <h2 className="mb-5 text-lg font-semibold">Quick Actions</h2>

      <div className="grid gap-3">
        <Link href="/observations/new">
          <Button className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            New Observation
          </Button>
        </Link>
        <Link href="/alerts">
          <Button variant="secondary" className="w-full">
            <TriangleAlert className="mr-2 h-4 w-4" />
            View Alerts
          </Button>
        </Link>

        <Link href="/reports">
          <Button variant="secondary" className="w-full">
            <FileText className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </Link>

        <Link href="/stations">
          <Button variant="secondary" className="w-full">
            <Map className="mr-2 h-4 w-4" />
            Weather Stations
          </Button>
        </Link>
      </div>
    </div>
  );
}
