import { getDashboardStats } from "@/lib/db";
import DashboardFilters from "./DashboardFilters";

export default function DashboardPage() {
  const s = getDashboardStats();

  const kpis = [
    { label: "Active Vehicles", value: s.active, tone: "border-l-blue-500" },
    { label: "Available Vehicles", value: s.available, tone: "border-l-emerald-500" },
    { label: "Vehicles in Maintenance", value: s.inShop, tone: "border-l-amber-500" },
    { label: "Active Trips", value: s.activeTrips, tone: "border-l-blue-500" },
    { label: "Pending Trips", value: s.pendingTrips, tone: "border-l-slate-400" },
    { label: "Drivers on Duty", value: s.onDuty, tone: "border-l-emerald-500" },
    { label: "Fleet Utilization", value: `${s.utilization}%`, tone: "border-l-emerald-500" },
  ];

  return (
    <>
      <h1 className="text-lg font-semibold text-slate-900">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className={`bg-white rounded-xl border border-slate-200 border-l-4 ${k.tone} p-4`}>
            <div className="text-[11px] uppercase tracking-wide text-slate-400 mb-1">{k.label}</div>
            <div className="text-2xl font-semibold text-slate-900">{k.value}</div>
          </div>
        ))}
      </div>

      <DashboardFilters vehicles={s.vehicles} trips={s.trips} />
    </>
  );
}
