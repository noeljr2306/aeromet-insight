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
  // onValueChange from Select can pass null and event details, so accept those
  setWindDirection: (value: string | null, eventDetails?: any) => void;
}

export default function WindSection({ form, update, setWindDirection }: Props) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Wind Information</h2>

        <p className="text-sm text-muted-foreground">
          Record the current wind conditions.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="windSpeed">Wind Speed (km/h)</Label>

          <Input
            id="windSpeed"
            name="windSpeed"
            type="number"
            placeholder="15"
            value={form.windSpeed}
            onChange={update}
          />
        </div>

        <div className="space-y-2">
          <Label>Wind Direction</Label>

          <Select value={form.windDirection} onValueChange={setWindDirection}>
            <SelectTrigger>
              <SelectValue placeholder="Select direction" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="N">North (N)</SelectItem>
              <SelectItem value="NE">North-East (NE)</SelectItem>
              <SelectItem value="E">East (E)</SelectItem>
              <SelectItem value="SE">South-East (SE)</SelectItem>
              <SelectItem value="S">South (S)</SelectItem>
              <SelectItem value="SW">South-West (SW)</SelectItem>
              <SelectItem value="W">West (W)</SelectItem>
              <SelectItem value="NW">North-West (NW)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
}
