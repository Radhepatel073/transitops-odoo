export type Role = "fleet_manager" | "dispatcher" | "safety_officer" | "financial_analyst";

export const roleLabels: Record<Role, string> = {
  fleet_manager: "Fleet Manager",
  dispatcher: "Dispatcher",
  safety_officer: "Safety Officer",
  financial_analyst: "Financial Analyst",
};

export const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
  { href: "/fleet", label: "Fleet", icon: "Truck", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
  { href: "/drivers", label: "Drivers", icon: "Users", roles: ["fleet_manager", "dispatcher", "safety_officer"] },
  { href: "/trips", label: "Trips", icon: "Route", roles: ["fleet_manager", "dispatcher", "safety_officer"] },
  { href: "/maintenance", label: "Maintenance", icon: "Wrench", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
  { href: "/fuel-expenses", label: "Fuel & Expenses", icon: "Fuel", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
  { href: "/analytics", label: "Analytics", icon: "BarChart3", roles: ["fleet_manager", "dispatcher", "financial_analyst"] },
  { href: "/settings", label: "Settings", icon: "Settings", roles: ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"] },
] as const;
