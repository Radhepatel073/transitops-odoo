"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { addDriver, setDriverDuty } from "@/lib/db";
import db from "@/lib/db";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  license_id: z.string().min(3, "License ID is required"),
  category: z.enum(["LMV", "HMV"]),
  expiry: z.string().min(4, "Expiry is required"),
  contact: z.string().min(6, "Contact number is required"),
});

export async function addDriverAction(
  _prev: { error?: string; success?: boolean } | undefined,
  formData: FormData
): Promise<{ error?: string; success?: boolean }> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  addDriver(parsed.data);
  revalidatePath("/drivers");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function toggleSuspendAction(formData: FormData) {
  const id = Number(formData.get("id"));
  const current = formData.get("current") as string;

  const nextSafety = current === "Suspended" ? "Available" : "Suspended";
  const nextDuty = nextSafety === "Suspended" ? "Suspended" : "Off Duty";

  db.prepare("UPDATE drivers SET safety_status=?, duty_status=? WHERE id=?").run(nextSafety, nextDuty, id);
  revalidatePath("/drivers");
  revalidatePath("/dashboard");
}
