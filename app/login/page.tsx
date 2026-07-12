"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { loginAction } from "./actions";

const roles = [
  { value: "dispatcher", label: "Dispatcher", email: "dispatch@transitops.io" },
  { value: "fleet_manager", label: "Fleet Manager", email: "fleet@transitops.io" },
  { value: "safety_officer", label: "Safety Officer", email: "safety@transitops.io" },
  { value: "financial_analyst", label: "Financial Analyst", email: "finance@transitops.io" },
];

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, {});
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Brand panel */}
      <div className="lg:w-[38%] bg-slate-900 text-white p-10 flex flex-col justify-between">
        <div>
          <div className="w-10 h-10 rounded-md bg-gradient-to-br from-orange-400 to-orange-600 mb-6" />
          <h1 className="text-2xl font-semibold">TransitOps</h1>
          <p className="text-slate-400 text-sm mt-1">Smart Transport Operations Platform</p>

          <div className="mt-12">
            <p className="text-slate-300 text-sm font-medium mb-3">One login, four roles:</p>
            <ul className="space-y-2 text-sm text-slate-400">
              {roles.map((r) => (
                <li key={r.value} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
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
          <h2 className="text-xl font-semibold text-slate-900">Sign in to your account</h2>
          <p className="text-sm text-slate-500 mt-1">Enter your credentials to continue</p>

          <form action={formAction} className="mt-8 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
              <input
                name="email"
                type="email"
                required
                defaultValue="dispatch@transitops.io"
                placeholder="you@transitops.io"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-slate-500">Password</label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotOpen(true);
                    setResetSent(false);
                  }}
                  className="text-xs text-blue-600 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <input
                name="password"
                type="password"
                required
                defaultValue="password123"
                placeholder="••••••••"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Role (RBAC)</label>
              <select
                name="role"
                defaultValue="dispatcher"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-300"
              >
                {roles.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-500">
              <input type="checkbox" name="remember" defaultChecked className="rounded border-slate-300" />
              Remember me
            </label>

            {state?.error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                ✕ {state.error}
              </div>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-medium rounded-lg py-2.5 text-sm transition-colors"
            >
              {pending ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100 text-xs text-slate-500 space-y-1">
            <p className="font-medium text-slate-600">Access is scoped by role after login:</p>
            <p>Fleet Manager → Fleet, Maintenance</p>
            <p>Dispatcher → Dashboard, Trips</p>
            <p>Safety Officer → Drivers, Compliance</p>
            <p>Financial Analyst → Fuel &amp; Expenses, Analytics</p>
            <p className="pt-2 text-slate-400">Demo password for every role: password123</p>
          </div>

          <div className="mt-4 text-sm text-slate-500 text-center">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-orange-600 font-medium hover:underline">
              Sign up
            </Link>
          </div>
        </div>
      </div>

      {forgotOpen && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6">
            {!resetSent ? (
              <>
                <h3 className="text-lg font-semibold text-slate-900">Reset your password</h3>
                <p className="text-sm text-slate-500 mt-1">
                  Enter your account email and we&apos;ll send a reset link.
                </p>
                <div className="mt-4">
                  <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
                  <input
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="you@transitops.io"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
                  />
                </div>
                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setForgotOpen(false)}
                    className="flex-1 border border-slate-200 text-slate-600 rounded-lg py-2 text-sm hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={!resetEmail}
                    onClick={() => setResetSent(true)}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-medium rounded-lg py-2 text-sm"
                  >
                    Send reset link
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-lg font-semibold text-slate-900">Check your inbox</h3>
                <p className="text-sm text-slate-500 mt-2">
                  If an account exists for <span className="font-medium text-slate-700">{resetEmail}</span>, a
                  password reset link is on its way.
                </p>
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="mt-5 w-full bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg py-2 text-sm"
                >
                  Back to sign in
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
