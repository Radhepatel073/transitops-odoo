import { getDrivers } from "@/lib/db";
import AddDriverForm from "./AddDriverForm";
import { toggleSuspendAction } from "./actions";

const safetyStyles: Record<string, string> = {
  Available: "bg-emerald-100 text-emerald-700",
  Suspended: "bg-red-100 text-red-700",
};
const dutyStyles: Record<string, string> = {
  Available: "bg-emerald-100 text-emerald-700",
  "On Trip": "bg-blue-100 text-blue-700",
  "Off Duty": "bg-slate-200 text-slate-600",
  Suspended: "bg-red-100 text-red-700",
};

export default function DriversPage() {
  const drivers = getDrivers();

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-slate-900">Drivers &amp; Safety Profiles</h1>
        <AddDriverForm />
      </div>

      <p className="text-xs text-red-500">
        Rule: Expired license or suspended status → blocked from trip assignment.
      </p>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm min-w-[760px]">
          <thead>
            <tr className="text-left text-slate-400 text-xs uppercase tracking-wide border-b border-slate-100">
              <th className="py-3 px-4 font-medium">Driver</th>
              <th className="py-3 px-4 font-medium">License ID</th>
              <th className="py-3 px-4 font-medium">Category</th>
              <th className="py-3 px-4 font-medium">Expiry</th>
              <th className="py-3 px-4 font-medium">Contact</th>
              <th className="py-3 px-4 font-medium">Trips</th>
              <th className="py-3 px-4 font-medium">Safety</th>
              <th className="py-3 px-4 font-medium">Status</th>
              <th className="py-3 px-4 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((d) => (
              <tr key={d.id} className="border-b border-slate-50 last:border-0">
                <td className="py-3 px-4 font-medium text-slate-700">{d.name}</td>
                <td className="py-3 px-4 text-slate-600">{d.license_id}</td>
                <td className="py-3 px-4 text-slate-600">{d.category}</td>
                <td className={`py-3 px-4 ${d.expiry.includes("expired") ? "text-red-500" : "text-slate-600"}`}>
                  {d.expiry}
                </td>
                <td className="py-3 px-4 text-slate-600">{d.contact}</td>
                <td className="py-3 px-4 text-slate-600">{d.trips_completed}</td>
                <td className="py-3 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${safetyStyles[d.safety_status]}`}>
                    {d.safety_status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${dutyStyles[d.duty_status]}`}>
                    {d.duty_status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <form action={toggleSuspendAction}>
                    <input type="hidden" name="id" value={d.id} />
                    <input type="hidden" name="current" value={d.safety_status} />
                    <button className="text-xs font-medium text-orange-600 hover:underline">
                      {d.safety_status === "Suspended" ? "Reinstate" : "Suspend"}
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
