"use client";

import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip } from "recharts";

export default function MileageChart({ data }: { data: { m: string; v: number }[] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "#f8fafc" }} />
          <Bar dataKey="v" fill="#3b82f6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
