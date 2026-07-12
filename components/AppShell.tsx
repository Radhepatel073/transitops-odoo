"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Truck, Users, Route, Wrench, Fuel, BarChart3,
  Settings, Search, ChevronDown, Menu, LogOut,
} from "lucide-react";
import { navItems, roleLabels, type Role } from "@/lib/nav";
import { signOutAction } from "@/app/(app)/actions";

const icons: Record<string, any> = {
  LayoutDashboard, Truck, Users, Route, Wrench, Fuel, BarChart3, Settings,
};

export default function AppShell({
  role,
  name,
  children,
}: {
  role: Role;
  name: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const visibleItems = navItems.filter((i) => (i.roles as readonly string[]).includes(role));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex">
      <aside
        className={`fixed z-30 inset-y-0 left-0 w-60 bg-white border-r border-slate-200 flex flex-col
        transform transition-transform duration-200 lg:translate-x-0 lg:static
        ${navOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-16 flex items-center gap-2 px-5 border-b border-slate-100">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-orange-400 to-orange-600" />
          <span className="font-semibold tracking-tight text-slate-900">TransitOps</span>
        </div>
        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
          {visibleItems.map(({ href, label, icon }) => {
            const Icon = icons[icon];
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setNavOpen(false)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors
                ${active ? "bg-orange-50 text-orange-700 font-medium" : "text-slate-600 hover:bg-slate-50"}`}
              >
                <Icon size={17} strokeWidth={2} />
                {label}
              </Link>
            );
          })}
        </nav>
        <form action={signOutAction} className="p-2 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-500 hover:bg-slate-50">
            <LogOut size={17} />
            Sign out
          </button>
        </form>
      </aside>

      {navOpen && (
        <div className="fixed inset-0 bg-black/20 z-20 lg:hidden" onClick={() => setNavOpen(false)} />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center gap-3 px-4 sm:px-6 sticky top-0 z-10">
          <button className="lg:hidden text-slate-500" onClick={() => setNavOpen(true)}>
            <Menu size={20} />
          </button>
          <div className="relative flex-1 max-w-md">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search vehicles, drivers, trips…"
              className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>
          <div className="ml-auto flex items-center gap-2 pl-3 border-l border-slate-200">
            <div className="w-8 h-8 rounded-full bg-slate-800 text-white text-xs flex items-center justify-center font-medium">
              {name.slice(0, 2).toUpperCase()}
            </div>
            <div className="hidden sm:flex items-center gap-1 text-sm">
              <span className="text-slate-700">{name}</span>
              <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-medium">
                {roleLabels[role]}
              </span>
              <ChevronDown size={14} className="text-slate-400" />
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 space-y-6">{children}</main>
      </div>
    </div>
  );
}
