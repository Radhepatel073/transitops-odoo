"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { addVehicle, getVehicleByRegNo } from "@/lib/db";

const schema = z.object({
  reg_no: z.string().min(3, "Registration number is required"),
  name: z.string().min(1, "Name/model is required"),
  type: z.enum(["Van", "Truck", "Mini", "Bus"]),
  capacity_kg: z.coerce.number().positive("Capacity must be greater than 0"),
  odometer: z.coerce.number().min(0),
  acq_cost: z.coerce.number().min(0),
});

export async function addVehicleAction(
  _prev: { error?: string; success?: boolean } | undefined,
  formData: FormData
): Promise<{ error?: string; success?: boolean }> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  if (getVehicleByRegNo(parsed.data.reg_no)) {
    return { error: "Registration number must be unique — a vehicle with this reg. no. already exists." };
  }

  addVehicle(parsed.data);
  revalidatePath("/fleet");
  revalidatePath("/dashboard");
  return { success: true };
}
