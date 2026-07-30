"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  observationId: string | null;
}

export default function EditObservationDialog({
  open,
  onOpenChange,
  observationId,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    station: "",
    temperature: "",
    humidity: "",
    pressure: "",
    windSpeed: "",
    windDirection: "",
    visibility: "",
    cloudCover: "",
  });

  useEffect(() => {
    if (!open || !observationId) return;

    async function loadObservation() {
      const response = await fetch(`/api/observations/${observationId}`);

      const data = await response.json();

      setForm({
        station: data.station ?? "",
        temperature: String(data.temperature ?? ""),
        humidity: String(data.humidity ?? ""),
        pressure: String(data.pressure ?? ""),
        windSpeed: String(data.windSpeed ?? ""),
        windDirection: data.windDirection ?? "",
        visibility: String(data.visibility ?? ""),
        cloudCover: data.cloudCover ?? "",
      });
    }

    loadObservation();
  }, [open, observationId]);

  function update(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function save() {
    if (!observationId) return;

    try {
      setLoading(true);

      await fetch(`/api/observations/${observationId}`, {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...form,

          temperature: Number(form.temperature),

          humidity: Number(form.humidity),

          pressure: Number(form.pressure),

          windSpeed: Number(form.windSpeed),

          visibility: Number(form.visibility),
        }),
      });

      onOpenChange(false);
      toast.success("Observation updated successfully");

      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Observation</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 sm:grid-cols-2">
          {Object.keys(form).map((field) => (
            <div key={field} className="space-y-2">
              <label className="text-sm capitalize">{field}</label>

              <Input
                name={field}
                value={form[field as keyof typeof form]}
                onChange={update}
              />
            </div>
          ))}
        </div>

        <Button onClick={save} disabled={loading}>
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
