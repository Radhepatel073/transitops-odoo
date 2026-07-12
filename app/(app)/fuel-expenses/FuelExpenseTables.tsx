"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

const statusStyles: Record<string, string> = {
  Available: "bg-emerald-100 text-emerald-700",
  Completed: "bg-emerald-100 text-emerald-700",
};

export default function FuelExpenseTables({
  fuelLogs,
  expenses,
  total,
}: {
  fuelLogs: any[];
  expenses: any[];
  total: number;
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");

  const filteredFuel = useMemo(() => {
    const q = query.trim().toLowerCase();
    return fuelLogs.filter((f) => !q || (f.vehicle_name ?? "").toLowerCase().includes(q));
  }, [fuelLogs, query]);

  const filteredExpenses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return expenses.filter((e) => {
      const matchesQuery =
        !q ||
        (e.vehicle_name ?? "").toLowerCase().includes(q) ||
        e.trip_code.toLowerCase().includes(q);
      const matchesStatus = status === "All" || e.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [expenses, query, status]);

  return (
    <div className="lg:col-span-2 space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vehicle or trip…"
            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-300"
        >
          {["All", "Available", "Completed"].map((s) => (
            <option key={s} value={s}>
              Expense Status: {s}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="font-semibold text-slate-900 mb-4">Fuel Logs</h2>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm min-w-[420px]">
            <thead>
              <tr className="text-left text-slate-400 text-xs uppercase tracking-wide border-b border-slate-100">
                <th className="py-2 font-medium">Vehicle</th>
                <th className="py-2 font-medium">Date</th>
                <th className="py-2 font-medium">Liters</th>
                <th className="py-2 font-medium">Cost</th>
              </tr>
            </thead>
            <tbody>
              {filteredFuel.map((f: any) => (
                <tr key={f.id} className="border-b border-slate-50 last:border-0">
                  <td className="py-2.5 font-medium text-slate-700">{f.vehicle_name}</td>
                  <td className="py-2.5 text-slate-600">{f.log_date}</td>
                  <td className="py-2.5 text-slate-600">{f.liters} L</td>
                  <td className="py-2.5 text-slate-600">₹{f.cost.toLocaleString()}</td>
                </tr>
              ))}
              {filteredFuel.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-slate-400">
                    No fuel logs match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="font-semibold text-slate-900 mb-4">Other Expenses (Toll / Misc)</h2>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm min-w-[480px]">
            <thead>
              <tr className="text-left text-slate-400 text-xs uppercase tracking-wide border-b border-slate-100">
                <th className="py-2 font-medium">Trip</th>
                <th className="py-2 font-medium">Vehicle</th>
                <th className="py-2 font-medium">Toll</th>
                <th className="py-2 font-medium">Other</th>
                <th className="py-2 font-medium">Collected</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((e: any) => (
                <tr key={e.id} className="border-b border-slate-50 last:border-0">
                  <td className="py-2.5 font-medium text-slate-700">{e.trip_code}</td>
                  <td className="py-2.5 text-slate-600">{e.vehicle_name}</td>
                  <td className="py-2.5 text-slate-600">₹{e.toll}</td>
                  <td className="py-2.5 text-slate-600">₹{e.other}</td>
                  <td className="py-2.5 text-slate-600">₹{e.amount_collected.toLocaleString()}</td>
                  <td className="py-2.5">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[e.status]}`}>
                      {e.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredExpenses.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-400">
                    No expenses match your search/filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex justify-end mt-4 pt-4 border-t border-slate-100">
          <div className="text-sm">
            <span className="text-slate-500">Total Operational Cost (Auto) = Fuel + Maint. + Toll: </span>
            <span className="font-semibold text-orange-600">₹{total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
