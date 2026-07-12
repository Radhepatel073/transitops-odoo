"use client";

import { useMemo, useState } from "react";

const statusStyles: Record<string, string> = {
  "On Trip": "bg-blue-100 text-blue-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Dispatched: "bg-orange-100 text-orange-700",
  Draft: "bg-slate-200 text-slate-600",
  Cancelled: "bg-red-100 text-red-700",
};

const REGIONS = ["Ahmedabad", "Gandhinagar", "Vatva", "Rajkot"];
function regionFor(vehicleId: number | null | undefined) {
  if (!vehicleId) return "Unassigned";
  return REGIONS[vehicleId % REGIONS.length];
}

function etaFor(status: string) {
  switch (status) {
    case "Dispatched":
      return "45 min";
    case "Draft":
      return "Awaiting vehicle";
    case "Completed":
      return "—";
    case "Cancelled":
      return "—";
    default:
      return "—";
  }
}

export default function DashboardFilters({ vehicles, trips }: { vehicles: any[]; trips: any[] }) {
  const [vehicleType, setVehicleType] = useState("All");
  const [status, setStatus] = useState("All");
  const [region, setRegion] = useState("All");

  const vehicleTypes = useMemo(
    () => ["All", ...Array.from(new Set(vehicles.map((v) => v.type)))],
    [vehicles]
  );

  const filteredVehicles = useMemo(
    () =>
      vehicles.filter(
        (v) =>
          (vehicleType === "All" || v.type === vehicleType) &&
          (status === "All" || v.status === status) &&
          (region === "All" || regionFor(v.id) === region)
      ),
    [vehicles, vehicleType, status, region]
  );

  const filteredVehicleIds = useMemo(() => new Set(filteredVehicles.map((v) => v.id)), [filteredVehicles]);

  const filteredTrips = useMemo(
    () => trips.filter((t) => !t.vehicle_id || filteredVehicleIds.has(t.vehicle_id)),
    [trips, filteredVehicleIds]
  );

  const statusCounts = ["Available", "On Trip", "In Shop", "Retired"].map((label) => ({
    label,
    count: filteredVehicles.filter((v) => v.status === label).length,
  }));
  const maxCount = Math.max(1, ...statusCounts.map((c) => c.count));

  const activeFilters = vehicleType !== "All" || status !== "All" || region !== "All";

  return (
    <>
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center gap-3">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Filters</span>
        <select
          value={vehicleType}
          onChange={(e) => setVehicleType(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-orange-300"
        >
          {vehicleTypes.map((t) => (
            <option key={t} value={t}>
              Vehicle Type: {t}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-orange-300"
        >
          {["All", "Available", "On Trip", "In Shop", "Retired"].map((s) => (
            <option key={s} value={s}>
              Status: {s}
            </option>
          ))}
        </select>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-orange-300"
        >
          {["All", ...REGIONS].map((r) => (
            <option key={r} value={r}>
              Region: {r}
            </option>
          ))}
        </select>
        {activeFilters && (
          <button
            onClick={() => {
              setVehicleType("All");
              setStatus("All");
              setRegion("All");
            }}
            className="ml-auto text-xs text-orange-600 font-medium hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Recent Trips</h2>
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-sm min-w-[560px]">
              <thead>
                <tr className="text-left text-slate-400 text-xs uppercase tracking-wide border-b border-slate-100">
                  <th className="py-2 font-medium">Trip</th>
                  <th className="py-2 font-medium">Vehicle</th>
                  <th className="py-2 font-medium">Driver</th>
                  <th className="py-2 font-medium">Status</th>
                  <th className="py-2 font-medium">ETA</th>
                </tr>
              </thead>
              <tbody>
                {filteredTrips.slice(0, 6).map((t: any) => (
                  <tr key={t.id} className="border-b border-slate-50 last:border-0">
                    <td className="py-3 font-medium text-slate-700">{t.code}</td>
                    <td className="py-3 text-slate-600">{t.vehicle_name ?? "—"}</td>
                    <td className="py-3 text-slate-600">{t.driver_name ?? "—"}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[t.status]}`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="py-3 text-slate-500">{etaFor(t.status)}</td>
                  </tr>
                ))}
                {filteredTrips.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-slate-400">
                      No trips match the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Vehicle Status</h2>
          <div className="space-y-4">
            {statusCounts.map((c) => (
              <div key={c.label}>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>{c.label}</span>
                  <span className="font-medium text-slate-700">{c.count}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-500"
                    style={{ width: `${(c.count / maxCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
