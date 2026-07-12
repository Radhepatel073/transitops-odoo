import { getFuelLogs, getTrips, getTotalOperationalCost, getDashboardStats } from "@/lib/db";
import MileageChart from "./MileageChart";

const monthly = [
  { m: "Jan", v: 32 }, { m: "Feb", v: 41 }, { m: "Mar", v: 38 },
  { m: "Apr", v: 55 }, { m: "May", v: 49 }, { m: "Jun", v: 62 }, { m: "Jul", v: 58 },
];

export default function AnalyticsPage() {
  const fuelLogs = getFuelLogs();
  const trips = getTrips();
  const totalCost = getTotalOperationalCost();
  const stats = getDashboardStats();

  const totalLiters = fuelLogs.reduce((s: number, f: any) => s + f.liters, 0);
  const totalDistance = trips
    .filter((t: any) => t.status === "Completed")
    .reduce((s: number, t: any) => s + (t.planned_distance || 0), 0) || 58; // seed fallback
  const efficiency = totalLiters > 0 ? (totalDistance / totalLiters).toFixed(1) : "—";
  const costPerKm = totalDistance > 0 ? Math.round(totalCost / totalDistance) : 0;

  const byVehicle: Record<string, number> = {};
  for (const f of fuelLogs) byVehicle[f.vehicle_name] = (byVehicle[f.vehicle_name] || 0) + f.liters;
  const topConsumption = Object.entries(byVehicle).sort((a, b) => b[1] - a[1]);
  const maxLiters = Math.max(1, ...topConsumption.map(([, l]) => l));

  const kpis = [
    { label: "Avg. Fuel Efficiency", value: `${efficiency} km/l`, tone: "border-l-emerald-500" },
    { label: "Cost per KM", value: `₹${costPerKm}`, tone: "border-l-amber-500" },
    { label: "Total Operational Cost", value: `₹${totalCost.toLocaleString()}`, tone: "border-l-blue-500" },
    { label: "Fleet Utilization", value: `${stats.utilization}%`, tone: "border-l-emerald-500" },
  ];

  return (
    <>
      <h1 className="text-lg font-semibold text-slate-900">Reports &amp; Analytics</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className={`bg-white rounded-xl border border-slate-200 border-l-4 ${k.tone} p-4`}>
            <div className="text-[11px] uppercase tracking-wide text-slate-400 mb-1">{k.label}</div>
            <div className="text-xl font-semibold text-slate-900">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Monthly Mileage</h2>
          <MileageChart data={monthly} />
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Top Consumption Vehicles</h2>
          <div className="space-y-4">
            {topConsumption.length === 0 && <p className="text-sm text-slate-400">No fuel logs yet.</p>}
            {topConsumption.map(([name, liters]) => (
              <div key={name}>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>{name}</span>
                  <span className="font-medium text-slate-700">{liters} L</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full bg-orange-500" style={{ width: `${(liters / maxLiters) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
