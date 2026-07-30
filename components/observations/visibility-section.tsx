"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ObservationFormData } from "./types";

interface Props {
  form: ObservationFormData;
  update: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setCloudCover: (value: string) => void;
}

export default function VisibilitySection({
  form,
  update,
  setCloudCover,
}: Props) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Visibility & Cloud Conditions</h2>

        <p className="text-sm text-muted-foreground">
          Enter the current visibility and cloud information.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="visibility">Visibility (km)</Label>

          <Input
            id="visibility"
            name="visibility"
            type="number"
            placeholder="10"
            value={form.visibility}
            onChange={update}
          />
        </div>

        <div className="space-y-2">
          <Label>Cloud Cover</Label>

          <Select
            value={form.cloudCover}
            onValueChange={(value) => setCloudCover(value ?? "")}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select cloud cover" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="CLR">Clear (CLR)</SelectItem>
              <SelectItem value="FEW">Few Clouds (FEW)</SelectItem>
              <SelectItem value="SCT">Scattered (SCT)</SelectItem>
              <SelectItem value="BKN">Broken (BKN)</SelectItem>
              <SelectItem value="OVC">Overcast (OVC)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
}
