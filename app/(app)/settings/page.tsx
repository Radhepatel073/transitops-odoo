import { auth } from "@/auth";
import { getPermissions, type Role } from "@/lib/db";
import { updatePermissionAction } from "./actions";
import { roleLabels } from "@/lib/nav";

const modules = ["Dashboard", "Fleet", "Drivers", "Trips", "Maintenance", "Fuel & Expenses", "Analytics"];
const roles: Role[] = ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"];

const levelStyles: Record<string, string> = {
  full: "bg-emerald-100 text-emerald-700",
  edit: "bg-blue-100 text-blue-700",
  view: "bg-amber-100 text-amber-700",
  none: "bg-slate-200 text-slate-500",
};

export default async function SettingsPage() {
  const session = await auth();
  const isAdmin = session?.user?.role === "fleet_manager";
  const perms = getPermissions();
  const level = (role: Role, module: string) =>
    perms.find((p) => p.role === role && p.module === module)?.level ?? "none";

  return (
    <>
      <h1 className="text-lg font-semibold text-slate-900">Settings &amp; RBAC</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900 mb-4">General</h2>
          <div className="space-y-3 text-sm">
            <div>
              <span className="block text-xs font-medium text-slate-500 mb-1">Display Name</span>
              <div className="border border-slate-200 rounded-lg px-3 py-2 text-slate-600 bg-slate-50">
                {session?.user?.name}
              </div>
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-500 mb-1">Email</span>
              <div className="border border-slate-200 rounded-lg px-3 py-2 text-slate-600 bg-slate-50">
                {session?.user?.email}
              </div>
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-500 mb-1">Signed in as</span>
              <div className="border border-slate-200 rounded-lg px-3 py-2 text-slate-600 bg-slate-50">
                {roleLabels[session?.user?.role as Role]}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Role Based Access (RBAC)</h2>
            {!isAdmin && (
              <span className="text-xs text-slate-400">Read-only · Fleet Manager can edit</span>
            )}
          </div>
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="text-left text-slate-400 text-xs uppercase tracking-wide border-b border-slate-100">
                  <th className="py-2 font-medium">Module</th>
                  {roles.map((r) => (
                    <th key={r} className="py-2 font-medium text-center">{roleLabels[r]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {modules.map((m) => (
                  <tr key={m} className="border-b border-slate-50 last:border-0">
                    <td className="py-2.5 font-medium text-slate-700">{m}</td>
                    {roles.map((r) => (
                      <td key={r} className="py-2.5 text-center">
                        {isAdmin ? (
                          <form action={updatePermissionAction}>
                            <input type="hidden" name="role" value={r} />
                            <input type="hidden" name="module" value={m} />
                            <select
                              name="level"
                              defaultValue={level(r, m)}
                              onChange={(e) => e.currentTarget.form?.requestSubmit()}
                              className={`text-xs font-medium rounded-full px-2 py-1 border-0 ${levelStyles[level(r, m)]}`}
                            >
                              <option value="full">Full</option>
                              <option value="edit">Edit</option>
                              <option value="view">View</option>
                              <option value="none">None</option>
                            </select>
                          </form>
                        ) : (
                          <span className={`text-xs font-medium rounded-full px-2 py-1 ${levelStyles[level(r, m)]}`}>
                            {level(r, m)}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
