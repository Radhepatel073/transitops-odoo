"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { addFuelLog, addExpense } from "@/lib/db";

const fuelSchema = z.object({
  vehicle_id: z.coerce.number().int().positive("Select a vehicle"),
  log_date: z.string().min(1, "Date is required"),
  liters: z.coerce.number().positive("Liters must be greater than 0"),
  cost: z.coerce.number().min(0),
});

export async function addFuelAction(
  _prev: { error?: string; success?: boolean } | undefined,
  formData: FormData
): Promise<{ error?: string; success?: boolean }> {
  const parsed = fuelSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  addFuelLog(parsed.data);
  revalidatePath("/fuel-expenses");
  revalidatePath("/dashboard");
  return { success: true };
}

const expenseSchema = z.object({
  trip_code: z.string().min(1, "Trip code is required"),
  vehicle_id: z.coerce.number().int().positive("Select a vehicle"),
  toll: z.coerce.number().min(0),
  other: z.coerce.number().min(0),
  amount_collected: z.coerce.number().min(0),
});

export async function addExpenseAction(
  _prev: { error?: string; success?: boolean } | undefined,
  formData: FormData
): Promise<{ error?: string; success?: boolean }> {
  const parsed = expenseSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  addExpense(parsed.data);
  revalidatePath("/fuel-expenses");
  revalidatePath("/dashboard");
  return { success: true };
}
