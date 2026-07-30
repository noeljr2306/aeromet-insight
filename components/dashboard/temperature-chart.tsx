"use client";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { time: "06:00", temp: 24 },
  { time: "09:00", temp: 26 },
  { time: "12:00", temp: 30 },
  { time: "15:00", temp: 32 },
  { time: "18:00", temp: 29 },
  { time: "21:00", temp: 26 },
];

export default function TemperatureChart() {
  return (
    <div className="rounded-xl border bg-background p-6">
      <h2 className="mb-6 text-lg font-semibold">Temperature Trend</h2>

      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="4 4" />

            <XAxis dataKey="time" />

            <YAxis unit="°C" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="temp"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
