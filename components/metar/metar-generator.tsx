"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function MetarGenerator() {
  const [metar, setMetar] = useState("");

  async function generate() {
    const res = await fetch("/api/metar");

    const data = await res.json();

    setMetar(data.metar);
  }

  return (
    <div className="rounded-xl border bg-background p-6">
      <h2 className="mb-5 text-xl font-semibold">Generate METAR</h2>

      <Button onClick={generate} className="mb-5">
        Generate METAR
      </Button>

      <textarea
        readOnly
        value={metar}
        className="min-h-[220px] w-full rounded-lg border p-4 font-mono"
      />
    </div>
  );
}
