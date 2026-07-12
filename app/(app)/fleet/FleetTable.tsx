"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

const statusStyles: Record<string, string> = {
  Available: "bg-emerald-100 text-emerald-700",
  "On Trip": "bg-blue-100 text-blue-700",
  "In Shop": "bg-amber-100 text-amber-700",
  Retired: "bg-red-100 text-red-700",
};

export default function FleetTable({ vehicles }: { vehicles: any[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");

  const types = useMemo(() => ["All", ...Array.from(new Set(vehicles.map((v) => v.type)))], [vehicles]);
  const statuses = ["All", "Available", "On Trip", "In Shop", "Retired"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vehicles.filter((v) => {
      const matchesQuery =
        !q || v.reg_no.toLowerCase().includes(q) || v.name.toLowerCase().includes(q);
      const matchesType = type === "All" || v.type === type;
      const matchesStatus = status === "All" || v.status === status;
      return matchesQuery && matchesType && matchesStatus;
    });
  }, [vehicles, query, type, status]);

  return (
    <>
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reg. no. or name…"
            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
        </div>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-300"
        >
          {types.map((t) => (
            <option key={t} value={t}>
              Type: {t}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-300"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              Status: {s}
            </option>
          ))}
        </select>
        <span className="ml-auto text-xs text-slate-400">
          {filtered.length} of {vehicles.length} vehicles
        </span>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="text-left text-slate-400 text-xs uppercase tracking-wide border-b border-slate-100">
              <th className="py-3 px-4 font-medium">Reg. No.</th>
              <th className="py-3 px-4 font-medium">Name / Model</th>
              <th className="py-3 px-4 font-medium">Type</th>
              <th className="py-3 px-4 font-medium">Capacity</th>
              <th className="py-3 px-4 font-medium">Odometer</th>
              <th className="py-3 px-4 font-medium">Acq. Cost</th>
              <th className="py-3 px-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((v) => (
              <tr key={v.id} className="border-b border-slate-50 last:border-0">
                <td className="py-3 px-4 font-medium text-slate-700">{v.reg_no}</td>
                <td className="py-3 px-4 text-slate-600">{v.name}</td>
                <td className="py-3 px-4 text-slate-600">{v.type}</td>
                <td className="py-3 px-4 text-slate-600">{v.capacity_kg} kg</td>
                <td className="py-3 px-4 text-slate-600">{v.odometer.toLocaleString()}</td>
                <td className="py-3 px-4 text-slate-600">₹{v.acq_cost.toLocaleString()}</td>
                <td className="py-3 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[v.status]}`}>
                    {v.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="py-6 text-center text-slate-400">
                  No vehicles match your search/filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
