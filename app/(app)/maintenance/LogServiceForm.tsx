"use client";

import { useActionState, useRef, useEffect } from "react";
import { logServiceAction } from "./actions";

export default function LogServiceForm({ vehicles }: { vehicles: any[] }) {
  const [state, formAction, pending] = useActionState(logServiceAction, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) formRef.current?.reset();
  }, [state?.success]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <h2 className="font-semibold text-slate-900 mb-4">Log Service Record</h2>
      <form ref={formRef} action={formAction} className="space-y-3">
        <label className="block">
          <span className="block text-xs font-medium text-slate-500 mb-1">Vehicle</span>
          <select name="vehicle_id" required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300">
            <option value="">Select vehicle…</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>{v.name}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="block text-xs font-medium text-slate-500 mb-1">Service Type</span>
          <input name="service_type" required placeholder="Oil Change" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="block text-xs font-medium text-slate-500 mb-1">Cost (₹)</span>
            <input name="cost" type="number" required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-slate-500 mb-1">Date</span>
            <input name="service_date" type="date" required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
          </label>
        </div>
        <label className="block">
          <span className="block text-xs font-medium text-slate-500 mb-1">Status</span>
          <select name="status" required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300">
            <option value="In Shop">In Shop</option>
            <option value="Completed">Completed</option>
          </select>
        </label>

        {state?.error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{state.error}</p>
        )}

        <button type="submit" disabled={pending} className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-medium rounded-lg py-2.5 text-sm">
          {pending ? "Saving…" : "Save"}
        </button>
      </form>
      <div className="mt-4 text-xs text-slate-400 space-y-1">
        <p>Available → (log service) → In Shop</p>
        <p>In Shop → (log completed) → Available</p>
        <p className="text-red-400">In Shop vehicles are removed from the Trip Dispatcher pool.</p>
      </div>
    </div>
  );
}
