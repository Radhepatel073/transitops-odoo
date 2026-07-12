import Database from "better-sqlite3";
import path from "path";
import fs from "fs";
import bcrypt from "bcryptjs";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, "transitops.db"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// ---------- Schema ----------
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('fleet_manager','dispatcher','safety_officer','financial_analyst'))
);

CREATE TABLE IF NOT EXISTS vehicles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reg_no TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  capacity_kg INTEGER NOT NULL,
  odometer INTEGER NOT NULL DEFAULT 0,
  acq_cost INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Available' CHECK(status IN ('Available','On Trip','In Shop','Retired'))
);

CREATE TABLE IF NOT EXISTS drivers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  license_id TEXT NOT NULL,
  category TEXT NOT NULL,
  expiry TEXT NOT NULL,
  contact TEXT NOT NULL,
  trips_completed INTEGER NOT NULL DEFAULT 0,
  safety_status TEXT NOT NULL DEFAULT 'Available' CHECK(safety_status IN ('Available','Suspended')),
  duty_status TEXT NOT NULL DEFAULT 'Off Duty' CHECK(duty_status IN ('Available','On Trip','Off Duty','Suspended'))
);

CREATE TABLE IF NOT EXISTS trips (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT UNIQUE NOT NULL,
  source TEXT NOT NULL,
  destination TEXT NOT NULL,
  vehicle_id INTEGER REFERENCES vehicles(id),
  driver_id INTEGER REFERENCES drivers(id),
  cargo_weight INTEGER NOT NULL DEFAULT 0,
  planned_distance INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Draft' CHECK(status IN ('Draft','Dispatched','Completed','Cancelled')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS maintenance (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
  service_type TEXT NOT NULL,
  cost INTEGER NOT NULL DEFAULT 0,
  service_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'In Shop' CHECK(status IN ('In Shop','Completed'))
);

CREATE TABLE IF NOT EXISTS fuel_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
  log_date TEXT NOT NULL,
  liters REAL NOT NULL,
  cost INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS expenses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  trip_code TEXT NOT NULL,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
  toll INTEGER NOT NULL DEFAULT 0,
  other INTEGER NOT NULL DEFAULT 0,
  amount_collected INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Available' CHECK(status IN ('Available','Completed'))
);

CREATE TABLE IF NOT EXISTS permissions (
  role TEXT NOT NULL,
  module TEXT NOT NULL,
  level TEXT NOT NULL CHECK(level IN ('full','edit','view','none')),
  PRIMARY KEY (role, module)
);
`);

// ---------- Seed ----------
const userCount = (db.prepare("SELECT COUNT(*) c FROM users").get() as any).c;
if (userCount === 0) {
  const hash = bcrypt.hashSync("password123", 10);
  const insertUser = db.prepare(
    "INSERT INTO users (email, password_hash, name, role) VALUES (?,?,?,?)"
  );
  insertUser.run("fleet@transitops.io", hash, "Farhan (Fleet Manager)", "fleet_manager");
  insertUser.run("dispatch@transitops.io", hash, "Raven K.", "dispatcher");
  insertUser.run("safety@transitops.io", hash, "Sana (Safety Officer)", "safety_officer");
  insertUser.run("finance@transitops.io", hash, "Imran (Financial Analyst)", "financial_analyst");

  const insertVehicle = db.prepare(
    "INSERT INTO vehicles (reg_no, name, type, capacity_kg, odometer, acq_cost, status) VALUES (?,?,?,?,?,?,?)"
  );
  insertVehicle.run("GJ01AB4512", "VAN-05", "Van", 500, 74000, 620000, "Available");
  insertVehicle.run("GJ01AB4498", "TRUCK-11", "Truck", 5000, 182000, 2450000, "On Trip");
  insertVehicle.run("GJ01AB1120", "MINI-03", "Mini", 1000, 66000, 410000, "In Shop");
  insertVehicle.run("GJ01AB1008", "VAN-09", "Van", 750, 241400, 540000, "Retired");

  const insertDriver = db.prepare(
    "INSERT INTO drivers (name, license_id, category, expiry, contact, trips_completed, safety_status, duty_status) VALUES (?,?,?,?,?,?,?,?)"
  );
  insertDriver.run("Alex", "DL-88215", "LMV", "12/2028", "98765xxxxx", 167, "Available", "Available");
  insertDriver.run("John", "DL-44120", "HMV", "03/2025 expired", "92210xxxxx", 89, "Suspended", "Suspended");
  insertDriver.run("Priya", "DL-77031", "LMV", "08/2027", "99110xxxxx", 145, "Available", "On Trip");
  insertDriver.run("Sarah", "DL-90045", "HMV", "01/2027", "97440xxxxx", 201, "Available", "Off Duty");

  const insertTrip = db.prepare(
    "INSERT INTO trips (code, source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, status) VALUES (?,?,?,?,?,?,?,?)"
  );
  insertTrip.run("TR001", "Gandhinagar Depot", "Amdavad Hub", 1, 1, 45, 58, "Dispatched");
  insertTrip.run("TR002", "Vatva Industrial Area", "Sanand Warehouse", 2, null, 0, 0, "Draft");
  insertTrip.run("TR003", "Morbi", "Rajkot Depot", 3, 3, 0, 0, "Completed");

  const insertMaint = db.prepare(
    "INSERT INTO maintenance (vehicle_id, service_type, cost, service_date, status) VALUES (?,?,?,?,?)"
  );
  insertMaint.run(1, "Oil Change", 2500, "2026-07-04", "In Shop");
  insertMaint.run(2, "Engine Repair", 19000, "2026-06-28", "Completed");
  insertMaint.run(3, "Tyre Replace", 6200, "2026-07-06", "In Shop");

  const insertFuel = db.prepare(
    "INSERT INTO fuel_logs (vehicle_id, log_date, liters, cost) VALUES (?,?,?,?)"
  );
  insertFuel.run(1, "2026-07-05", 42, 5150);
  insertFuel.run(2, "2026-07-06", 110, 9400);
  insertFuel.run(3, "2026-07-06", 28, 3050);

  const insertExpense = db.prepare(
    "INSERT INTO expenses (trip_code, vehicle_id, toll, other, amount_collected, status) VALUES (?,?,?,?,?,?)"
  );
  insertExpense.run("TR001", 1, 120, 0, 0, "Available");
  insertExpense.run("TR003", 2, 340, 150, 19000, "Completed");

  const perms: [string, string, string][] = [
    // module, role -> level
    ["fleet_manager", "Fleet", "full"],
    ["fleet_manager", "Maintenance", "full"],
    ["fleet_manager", "Dashboard", "view"],
    ["fleet_manager", "Drivers", "view"],
    ["fleet_manager", "Trips", "view"],
    ["fleet_manager", "Fuel & Expenses", "view"],
    ["fleet_manager", "Analytics", "view"],

    ["dispatcher", "Dashboard", "full"],
    ["dispatcher", "Trips", "full"],
    ["dispatcher", "Fleet", "view"],
    ["dispatcher", "Drivers", "view"],
    ["dispatcher", "Maintenance", "view"],
    ["dispatcher", "Fuel & Expenses", "view"],
    ["dispatcher", "Analytics", "view"],

    ["safety_officer", "Drivers", "full"],
    ["safety_officer", "Dashboard", "view"],
    ["safety_officer", "Fleet", "view"],
    ["safety_officer", "Trips", "view"],
    ["safety_officer", "Maintenance", "view"],
    ["safety_officer", "Fuel & Expenses", "view"],
    ["safety_officer", "Analytics", "view"],

    ["financial_analyst", "Fuel & Expenses", "full"],
    ["financial_analyst", "Analytics", "full"],
    ["financial_analyst", "Dashboard", "view"],
    ["financial_analyst", "Fleet", "view"],
    ["financial_analyst", "Drivers", "view"],
    ["financial_analyst", "Trips", "view"],
    ["financial_analyst", "Maintenance", "view"],
  ];
  const insertPerm = db.prepare(
    "INSERT INTO permissions (role, module, level) VALUES (?,?,?)"
  );
  for (const [role, module, level] of perms) insertPerm.run(role, module, level);
}

export default db;

// ---------- Typed helpers ----------
export type Role = "fleet_manager" | "dispatcher" | "safety_officer" | "financial_analyst";

export function getUserByEmail(email: string) {
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email) as
    | { id: number; email: string; password_hash: string; name: string; role: Role }
    | undefined;
}

export function addUser(u: { email: string; password_hash: string; name: string; role: Role }) {
  return db
    .prepare("INSERT INTO users (email, password_hash, name, role) VALUES (?,?,?,?)")
    .run(u.email, u.password_hash, u.name, u.role);
}

export function getVehicles() {
  return db.prepare("SELECT * FROM vehicles ORDER BY id").all() as any[];
}
export function getVehicleByRegNo(reg_no: string) {
  return db.prepare("SELECT * FROM vehicles WHERE reg_no = ?").get(reg_no) as any;
}
export function addVehicle(v: {
  reg_no: string; name: string; type: string; capacity_kg: number; odometer: number; acq_cost: number;
}) {
  return db
    .prepare(
      "INSERT INTO vehicles (reg_no, name, type, capacity_kg, odometer, acq_cost, status) VALUES (?,?,?,?,?,?,'Available')"
    )
    .run(v.reg_no, v.name, v.type, v.capacity_kg, v.odometer, v.acq_cost);
}
export function setVehicleStatus(id: number, status: string) {
  db.prepare("UPDATE vehicles SET status=? WHERE id=?").run(status, id);
}

export function getDrivers() {
  return db.prepare("SELECT * FROM drivers ORDER BY id").all() as any[];
}
export function addDriver(d: {
  name: string; license_id: string; category: string; expiry: string; contact: string;
}) {
  return db
    .prepare(
      "INSERT INTO drivers (name, license_id, category, expiry, contact, trips_completed, safety_status, duty_status) VALUES (?,?,?,?,?,0,'Available','Off Duty')"
    )
    .run(d.name, d.license_id, d.category, d.expiry, d.contact);
}
export function setDriverDuty(id: number, duty_status: string) {
  db.prepare("UPDATE drivers SET duty_status=? WHERE id=?").run(duty_status, id);
}

export function getTrips() {
  return db
    .prepare(
      `SELECT t.*, v.name as vehicle_name, d.name as driver_name, v.capacity_kg as vehicle_capacity
       FROM trips t
       LEFT JOIN vehicles v ON v.id = t.vehicle_id
       LEFT JOIN drivers d ON d.id = t.driver_id
       ORDER BY t.id DESC`
    )
    .all() as any[];
}
export function createTrip(t: {
  code: string; source: string; destination: string; vehicle_id: number | null;
  driver_id: number | null; cargo_weight: number; planned_distance: number;
}) {
  db.prepare(
    `INSERT INTO trips (code, source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, status)
     VALUES (?,?,?,?,?,?,?, 'Draft')`
  ).run(t.code, t.source, t.destination, t.vehicle_id, t.driver_id, t.cargo_weight, t.planned_distance);
}
export function setTripStatus(id: number, status: string) {
  const trip = db.prepare("SELECT * FROM trips WHERE id=?").get(id) as any;
  db.prepare("UPDATE trips SET status=? WHERE id=?").run(status, id);
  if (status === "Dispatched" && trip?.vehicle_id) setVehicleStatus(trip.vehicle_id, "On Trip");
  if (status === "Dispatched" && trip?.driver_id) setDriverDuty(trip.driver_id, "On Trip");
  if (status === "Completed" && trip?.vehicle_id) setVehicleStatus(trip.vehicle_id, "Available");
  if (status === "Completed" && trip?.driver_id) setDriverDuty(trip.driver_id, "Off Duty");
}

export function getMaintenance() {
  return db
    .prepare(
      `SELECT m.*, v.name as vehicle_name FROM maintenance m
       LEFT JOIN vehicles v ON v.id = m.vehicle_id ORDER BY m.id DESC`
    )
    .all() as any[];
}
export function logService(m: {
  vehicle_id: number; service_type: string; cost: number; service_date: string; status: string;
}) {
  db.prepare(
    "INSERT INTO maintenance (vehicle_id, service_type, cost, service_date, status) VALUES (?,?,?,?,?)"
  ).run(m.vehicle_id, m.service_type, m.cost, m.service_date, m.status);
  setVehicleStatus(m.vehicle_id, m.status === "In Shop" ? "In Shop" : "Available");
}

export function getFuelLogs() {
  return db
    .prepare(
      `SELECT f.*, v.name as vehicle_name FROM fuel_logs f
       LEFT JOIN vehicles v ON v.id = f.vehicle_id ORDER BY f.id DESC`
    )
    .all() as any[];
}
export function addFuelLog(f: { vehicle_id: number; log_date: string; liters: number; cost: number }) {
  db.prepare("INSERT INTO fuel_logs (vehicle_id, log_date, liters, cost) VALUES (?,?,?,?)").run(
    f.vehicle_id, f.log_date, f.liters, f.cost
  );
}

export function getExpenses() {
  return db
    .prepare(
      `SELECT e.*, v.name as vehicle_name FROM expenses e
       LEFT JOIN vehicles v ON v.id = e.vehicle_id ORDER BY e.id DESC`
    )
    .all() as any[];
}
export function addExpense(e: {
  trip_code: string; vehicle_id: number; toll: number; other: number; amount_collected: number;
}) {
  db.prepare(
    "INSERT INTO expenses (trip_code, vehicle_id, toll, other, amount_collected, status) VALUES (?,?,?,?,?,'Available')"
  ).run(e.trip_code, e.vehicle_id, e.toll, e.other, e.amount_collected);
}

export function getTotalOperationalCost() {
  const fuel = (db.prepare("SELECT COALESCE(SUM(cost),0) c FROM fuel_logs").get() as any).c;
  const maint = (db.prepare("SELECT COALESCE(SUM(cost),0) c FROM maintenance").get() as any).c;
  const toll = (db.prepare("SELECT COALESCE(SUM(toll+other),0) c FROM expenses").get() as any).c;
  return fuel + maint + toll;
}

export function getPermissions() {
  return db.prepare("SELECT * FROM permissions").all() as { role: Role; module: string; level: string }[];
}
export function setPermission(role: Role, module: string, level: string) {
  db.prepare(
    `INSERT INTO permissions (role, module, level) VALUES (?,?,?)
     ON CONFLICT(role, module) DO UPDATE SET level = excluded.level`
  ).run(role, module, level);
}
export function can(role: Role, module: string): "full" | "edit" | "view" | "none" {
  const row = db
    .prepare("SELECT level FROM permissions WHERE role=? AND module=?")
    .get(role, module) as any;
  return (row?.level as any) ?? "none";
}

export function getDashboardStats() {
  const vehicles = getVehicles();
  const drivers = getDrivers();
  const trips = getTrips();
  const active = vehicles.filter((v) => v.status !== "Retired").length;
  const available = vehicles.filter((v) => v.status === "Available").length;
  const inShop = vehicles.filter((v) => v.status === "In Shop").length;
  const activeTrips = trips.filter((t) => t.status === "Dispatched").length;
  const pendingTrips = trips.filter((t) => t.status === "Draft").length;
  const onDuty = drivers.filter((d) => d.duty_status === "On Trip" || d.duty_status === "Available").length;
  const utilization = vehicles.length
    ? Math.round((vehicles.filter((v) => v.status === "On Trip").length / vehicles.length) * 100)
    : 0;
  return { active, available, inShop, activeTrips, pendingTrips, onDuty, utilization, trips, vehicles, drivers };
}
