"use client";

import { useActionState, useRef, useEffect, useState } from "react";
import { createTripAction } from "./actions";

export default function CreateTripForm({
  vehicles,
  drivers,
}: {
  vehicles: any[];
  drivers: any[];
}) {
  const [state, formAction, pending] = useActionState(createTripAction, {});
  const formRef = useRef<HTMLFormElement>(null);
  const [vehicleId, setVehicleId] = useState<string>("");
  const [cargo, setCargo] = useState<string>("");

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
      setVehicleId("");
      setCargo("");
    }
  }, [state?.success]);

  const selectedVehicle = vehicles.find((v) => String(v.id) === vehicleId);
  const cargoNum = Number(cargo) || 0;
  const overCapacity = selectedVehicle && cargoNum > selectedVehicle.capacity_kg;
  const availableVehicles = vehicles.filter((v) => v.status === "Available");
  const availableDrivers = drivers.filter((d) => d.safety_status !== "Suspended" && d.duty_status === "Available");

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h2 className="font-semibold text-slate-900 mb-4">Create Trip</h2>
      <form ref={formRef} action={formAction} className="space-y-3">
        <label className="block">
          <span className="block text-xs font-medium text-slate-500 mb-1">Source</span>
          <input name="source" required placeholder="Gandhinagar Depot" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
        </label>
        <label className="block">
          <span className="block text-xs font-medium text-slate-500 mb-1">Destination</span>
          <input name="destination" required placeholder="Ahmedabad Hub" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
        </label>
        <label className="block">
          <span className="block text-xs font-medium text-slate-500 mb-1">Vehicle (Available only)</span>
          <select
            name="vehicle_id"
            required
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
          >
            <option value="">Select vehicle…</option>
            {availableVehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} — {v.capacity_kg} kg capacity
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="block text-xs font-medium text-slate-500 mb-1">Driver (Available only)</span>
          <select name="driver_id" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300">
            <option value="">Unassigned</option>
            {availableDrivers.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="block text-xs font-medium text-slate-500 mb-1">Cargo Weight (kg)</span>
            <input
              name="cargo_weight"
              type="number"
              required
              value={cargo}
              onChange={(e) => setCargo(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-slate-500 mb-1">Planned Distance (km)</span>
            <input name="planned_distance" type="number" required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
          </label>
        </div>

        {selectedVehicle && (
          <div className={`text-xs rounded-lg px-3 py-2 border ${overCapacity ? "bg-red-50 border-red-100 text-red-600" : "bg-slate-50 border-slate-100 text-slate-500"}`}>
            Vehicle capacity: {selectedVehicle.capacity_kg} kg · Cargo weight: {cargoNum} kg
            {overCapacity && (
              <div className="font-medium mt-1">
                ✕ Capacity exceeded by {cargoNum - selectedVehicle.capacity_kg} kg — dispatch blocked
              </div>
            )}
          </div>
        )}

        {state?.error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{state.error}</p>
        )}
        {state?.success && (
          <p className="text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
            Trip created as Draft.
          </p>
        )}

        <button
          type="submit"
          disabled={pending || !!overCapacity}
          className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg py-2.5 text-sm"
        >
          {pending ? "Creating…" : overCapacity ? "Capacity exceeded — dispatch blocked" : "Create Trip"}
        </button>
      </form>
    </div>
  );
}
