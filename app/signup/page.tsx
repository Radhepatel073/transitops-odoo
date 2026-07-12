"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signUpAction } from "./actions";

const roles = [
  { value: "dispatcher", label: "Dispatcher" },
  { value: "fleet_manager", label: "Fleet Manager" },
  { value: "safety_officer", label: "Safety Officer" },
  { value: "financial_analyst", label: "Financial Analyst" },
];

export default function SignUpPage() {
  const [state, formAction, pending] = useActionState(signUpAction, {});

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Brand panel */}
      <div className="lg:w-[38%] bg-slate-900 text-white p-10 flex flex-col justify-between">
        <div>
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 mb-6" />
          <h1 className="text-2xl font-semibold">TransitOps</h1>
          <p className="text-slate-400 text-sm mt-1">Smart Transport Operations Platform</p>

          <div className="mt-12">
            <p className="text-slate-300 text-sm font-medium mb-3">Pick the role that fits you:</p>
            <ul className="space-y-2 text-sm text-slate-400">
              {roles.map((r) => (
                <li key={r.value} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-400" />
                  {r.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-xs text-slate-500">TransitOps © 2026 · RBAC Live</p>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h2 className="text-xl font-semibold text-slate-900">Create your account</h2>
          <p className="text-sm text-slate-500 mt-1">Sign up and get scoped access based on your role</p>

          <form action={formAction} className="mt-8 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Full Name</label>
              <input
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
              <input
                name="email"
                type="email"
                required
                placeholder="you@transitops.io"
                className="w-full border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Password</label>
              <input
                name="password"
                type="password"
                required
                placeholder="At least 6 characters"
                className="w-full border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Confirm Password</label>
              <input
                name="confirmPassword"
                type="password"
                required
                placeholder="Re-enter password"
                className="w-full border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Role (RBAC)</label>
              <select
                name="role"
                defaultValue="dispatcher"
                className="w-full border border-slate-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-300"
              >
                {roles.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            {state?.error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-100 px-3 py-2">
                ✕ {state.error}
              </div>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-medium py-2.5 text-sm transition-colors"
            >
              {pending ? "Creating account…" : "Sign Up"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100 text-sm text-slate-500 text-center">
            Already have an account?{" "}
            <Link href="/login" className="text-orange-600 font-medium hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
