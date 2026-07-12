"use client";

import { useActionState, useState, useRef, useEffect } from "react";
import { addDriverAction } from "./actions";

export default function AddDriverForm() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(addDriverAction, {});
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
        + Add Driver
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/30 z-40 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-semibold text-slate-900 mb-4">Add Driver</h3>
            <form ref={formRef} action={formAction} className="space-y-3">
              <label className="block">
                <span className="block text-xs font-medium text-slate-500 mb-1">Name</span>
                <input name="name" required className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="block text-xs font-medium text-slate-500 mb-1">License ID</span>
                  <input name="license_id" required placeholder="DL-XXXXX" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-slate-500 mb-1">Category</span>
                  <select name="category" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300">
                    <option>LMV</option>
                    <option>HMV</option>
                  </select>
                </label>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="block text-xs font-medium text-slate-500 mb-1">License Expiry</span>
                  <input name="expiry" required placeholder="MM/YYYY" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-slate-500 mb-1">Contact</span>
                  <input name="contact" required placeholder="98xxxxxxx" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300" />
                </label>
              </div>

              {state?.error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{state.error}</p>
              )}

              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setOpen(false)} className="flex-1 border border-slate-200 rounded-lg py-2 text-sm text-slate-600">
                  Cancel
                </button>
                <button type="submit" disabled={pending} className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white rounded-lg py-2 text-sm font-medium">
                  {pending ? "Saving…" : "Save Driver"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
