import { getTrips, getVehicles, getDrivers } from "@/lib/db";
import CreateTripForm from "./CreateTripForm";
import { advanceTripAction } from "./actions";

const statusStyles: Record<string, string> = {
  Draft: "bg-slate-200 text-slate-600",
  Dispatched: "bg-blue-100 text-blue-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700",
};

const nextStatus: Record<string, string | null> = {
  Draft: "Dispatched",
  Dispatched: "Completed",
  Completed: null,
  Cancelled: null,
};

export default function TripsPage() {
  const trips = getTrips();
  const vehicles = getVehicles();
  const drivers = getDrivers();

  return (
    <>
      <h1 className="text-lg font-semibold text-slate-900">Trip Dispatcher</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <CreateTripForm vehicles={vehicles} drivers={drivers} />

        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Live Board</h2>
          <div className="space-y-3">
            {trips.map((t: any) => (
              <div key={t.id} className="border border-slate-100 rounded-lg p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-medium text-slate-700">{t.code}</span>
                    <span className="text-slate-400 mx-2">·</span>
                    <span className="text-sm text-slate-600">{t.source} → {t.destination}</span>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[t.status]}`}>
                    {t.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs text-slate-500">
                  <span>
                    {t.vehicle_name ?? "No vehicle"} / {t.driver_name ?? "Awaiting driver"}
                    {t.cargo_weight ? ` · ${t.cargo_weight} kg cargo` : ""}
                  </span>
                  <div className="flex gap-2">
                    {nextStatus[t.status] && (
                      <form action={advanceTripAction}>
                        <input type="hidden" name="id" value={t.id} />
                        <input type="hidden" name="status" value={nextStatus[t.status]!} />
                        <button className="text-orange-600 font-medium hover:underline">
                          Mark {nextStatus[t.status]}
                        </button>
                      </form>
                    )}
                    {t.status === "Draft" && (
                      <form action={advanceTripAction}>
                        <input type="hidden" name="id" value={t.id} />
                        <input type="hidden" name="status" value="Cancelled" />
                        <button className="text-slate-400 hover:text-red-500">Cancel</button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {trips.length === 0 && <p className="text-sm text-slate-400">No trips yet — create one to get started.</p>}
          </div>
          <p className="text-xs text-slate-400 mt-4">
            On Completed: vehicle &amp; driver auto-return to Available.
          </p>
        </div>
      </div>
    </>
  );
}
