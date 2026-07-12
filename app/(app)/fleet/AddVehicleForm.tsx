"use client";

import { useActionState, useState, useRef, useEffect } from "react";
import { addVehicleAction } from "./actions";

export default function AddVehicleForm() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(addVehicleAction, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
      setOpen(false);
    }
  }, [state?.success]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded-lg"
      >
        + Add Vehicle
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/30 z-40 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div
            className="bg-white rounded-xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-semibold text-slate-900 mb-4">Add Vehicle</h3>
            <form ref={formRef} action={formAction} className="space-y-3">
              <Field label="Registration No.">
                <input name="reg_no" required placeholder="GJ01AB1234" className="input" />
              </Field>
              <Field label="Name / Model">
                <input name="name" required placeholder="VAN-06" className="input" />
              </Field>
              <Field label="Type">
                <select name="type" className="input">
                  <option>Van</option>
                  <option>Truck</option>
                  <option>Mini</option>
                  <option>Bus</option>
                </select>
              </Field>
              <div className="grid grid-cols-3 gap-2">
                <Field label="Capacity (kg)">
                  <input name="capacity_kg" type="number" required className="input" />
                </Field>
                <Field label="Odometer">
                  <input name="odometer" type="number" defaultValue={0} className="input" />
                </Field>
                <Field label="Acq. Cost">
                  <input name="acq_cost" type="number" defaultValue={0} className="input" />
                </Field>
              </div>

              {state?.error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {state.error}
                </p>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 border border-slate-200 rounded-lg py-2 text-sm text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={pending}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white rounded-lg py-2 text-sm font-medium"
                >
                  {pending ? "Saving…" : "Save Vehicle"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx global>{`
        .input {
          width: 100%;
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem;
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
        }
        .input:focus {
          outline: none;
          box-shadow: 0 0 0 2px #fdba74;
        }
      `}</style>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-500 mb-1">{label}</span>
      {children}
    </label>
  );
}
