"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createTrip, setTripStatus, getVehicles, getDrivers } from "@/lib/db";
import db from "@/lib/db";

const schema = z.object({
  source: z.string().min(1, "Source is required"),
  destination: z.string().min(1, "Destination is required"),
  vehicle_id: z.coerce.number().int().positive("Select a vehicle"),
  driver_id: z.coerce.number().int().optional(),
  cargo_weight: z.coerce.number().min(0),
  planned_distance: z.coerce.number().min(0),
});

export async function createTripAction(
  _prev: { error?: string; success?: boolean } | undefined,
  formData: FormData
): Promise<{ error?: string; success?: boolean }> {
  const raw = Object.fromEntries(formData);
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const vehicle = getVehicles().find((v) => v.id === parsed.data.vehicle_id);
  if (!vehicle) return { error: "Selected vehicle not found." };
  if (vehicle.status !== "Available") {
    return { error: `${vehicle.name} is currently ${vehicle.status} and cannot be dispatched.` };
  }
  if (parsed.data.cargo_weight > vehicle.capacity_kg) {
    const over = parsed.data.cargo_weight - vehicle.capacity_kg;
    return {
      error: `Vehicle capacity: ${vehicle.capacity_kg} kg · Cargo weight: ${parsed.data.cargo_weight} kg — capacity exceeded by ${over} kg. Dispatch blocked.`,
    };
  }

  if (parsed.data.driver_id) {
    const driver = getDrivers().find((d) => d.id === parsed.data.driver_id);
    if (driver && (driver.safety_status === "Suspended" || driver.duty_status !== "Available")) {
      return { error: `${driver.name} is not available for assignment (status: ${driver.duty_status}).` };
    }
  }

  const count = (db.prepare("SELECT COUNT(*) c FROM trips").get() as any).c;
  const code = `TR${String(count + 1).padStart(3, "0")}`;

  createTrip({
    code,
    source: parsed.data.source,
    destination: parsed.data.destination,
    vehicle_id: parsed.data.vehicle_id,
    driver_id: parsed.data.driver_id ?? null,
    cargo_weight: parsed.data.cargo_weight,
    planned_distance: parsed.data.planned_distance,
  });

  revalidatePath("/trips");
  revalidatePath("/dashboard");
  revalidatePath("/fleet");
  return { success: true };
}

export async function advanceTripAction(formData: FormData) {
  const id = Number(formData.get("id"));
  const status = formData.get("status") as string;
  setTripStatus(id, status);
  revalidatePath("/trips");
  revalidatePath("/dashboard");
  revalidatePath("/fleet");
  revalidatePath("/drivers");
}
