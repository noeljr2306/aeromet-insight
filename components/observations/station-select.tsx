"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function StationSelect({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Weather Station</label>

      <Select value={value} onValueChange={(val) => onChange(val ?? "")}>
        <SelectTrigger>
          <SelectValue placeholder="Select Station" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="DNAA">Abuja Airport (DNAA)</SelectItem>

          <SelectItem value="DNMM">Lagos Airport (DNMM)</SelectItem>

          <SelectItem value="DNPO">Port Harcourt Airport (DNPO)</SelectItem>

          <SelectItem value="DNKN">Kano Airport (DNKN)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
