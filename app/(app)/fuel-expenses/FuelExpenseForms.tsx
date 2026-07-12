"use client";

import { useActionState, useRef, useEffect, useState } from "react";
import { addFuelAction, addExpenseAction } from "./actions";

export default function FuelExpenseForms({ vehicles }: { vehicles: any[] }) {
  const [tab, setTab] = useState<"fuel" | "expense">("fuel");
  const [fuelState, fuelAction, fuelPending] = useActionState(addFuelAction, {});
  const [expState, expAction, expPending] = useActionState(addExpenseAction, {});
  const fuelRef = useRef<HTMLFormElement>(null);
  const expRef = useRef<HTMLFormElement>(null);

  useEffect(() => { if (fuelState?.success) fuelRef.current?.reset(); }, [fuelState?.success]);
  useEffect(() => { if (expState?.success) expRef.current?.reset(); }, [expState?.success]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTab("fuel")}
          className={`flex-1 text-sm font-medium py-2 rounded-lg ${tab === "fuel" ? "bg-orange-500 text-white" : "bg-slate-50 text-slate-500"}`}
        >
          + Log Fuel
        </button>
        <button
          onClick={() => setTab("expense")}
          className={`flex-1 text-sm font-medium py-2 rounded-lg ${tab === "expense" ? "bg-orange-500 text-white" : "bg-slate-50 text-slate-500"}`}
        >
          + Add Expense
        </button>
      </div>

      {tab === "fuel" ? (
        <form ref={fuelRef} action={fuelAction} className="space-y-3">
          <VehicleSelect vehicles={vehicles} />
          <div className="grid grid-cols-2 gap-2">
            <label className="block">
              <span className="block text-xs font-medium text-slate-500 mb-1">Date</span>
              <input name="log_date" type="date" required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
            </label>
            <label className="block">
              <span className="block text-xs font-medium text-slate-500 mb-1">Liters</span>
              <input name="liters" type="number" step="0.1" required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
            </label>
          </div>
          <label className="block">
            <span className="block text-xs font-medium text-slate-500 mb-1">Cost (₹)</span>
            <input name="cost" type="number" required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
          </label>
          {fuelState?.error && <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{fuelState.error}</p>}
          <button type="submit" disabled={fuelPending} className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-medium rounded-lg py-2.5 text-sm">
            {fuelPending ? "Saving…" : "Log Fuel"}
          </button>
        </form>
      ) : (
        <form ref={expRef} action={expAction} className="space-y-3">
          <label className="block">
            <span className="block text-xs font-medium text-slate-500 mb-1">Trip Code</span>
            <input name="trip_code" required placeholder="TR001" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
          </label>
          <VehicleSelect vehicles={vehicles} />
          <div className="grid grid-cols-3 gap-2">
            <label className="block">
              <span className="block text-xs font-medium text-slate-500 mb-1">Toll</span>
              <input name="toll" type="number" defaultValue={0} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
            </label>
            <label className="block">
              <span className="block text-xs font-medium text-slate-500 mb-1">Other</span>
              <input name="other" type="number" defaultValue={0} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
            </label>
            <label className="block">
              <span className="block text-xs font-medium text-slate-500 mb-1">Collected</span>
              <input name="amount_collected" type="number" defaultValue={0} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
            </label>
          </div>
          {expState?.error && <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{expState.error}</p>}
          <button type="submit" disabled={expPending} className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-medium rounded-lg py-2.5 text-sm">
            {expPending ? "Saving…" : "Add Expense"}
          </button>
        </form>
      )}
    </div>
  );
}

function VehicleSelect({ vehicles }: { vehicles: any[] }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-500 mb-1">Vehicle</span>
      <select name="vehicle_id" required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300">
        <option value="">Select vehicle…</option>
        {vehicles.map((v) => (
          <option key={v.id} value={v.id}>{v.name}</option>
        ))}
      </select>
    </label>
  );
}
