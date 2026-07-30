"use client";

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { time: "08:00", temp: 24 },
  { time: "09:00", temp: 25 },
  { time: "10:00", temp: 27 },
  { time: "11:00", temp: 29 },
  { time: "12:00", temp: 30 },
  { time: "13:00", temp: 31 },
];

export default function WeatherChart() {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h2 className="mb-6 text-lg font-semibold">Temperature Trend</h2>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="time" />

          <Tooltip />

          <Line type="monotone" dataKey="temp" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
