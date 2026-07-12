"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { logService } from "@/lib/db";

const schema = z.object({
  vehicle_id: z.coerce.number().int().positive("Select a vehicle"),
  service_type: z.string().min(1, "Service type is required"),
  cost: z.coerce.number().min(0),
  service_date: z.string().min(1, "Date is required"),
  status: z.enum(["In Shop", "Completed"]),
});

export async function logServiceAction(
  _prev: { error?: string; success?: boolean } | undefined,
  formData: FormData
): Promise<{ error?: string; success?: boolean }> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  logService(parsed.data);
  revalidatePath("/maintenance");
  revalidatePath("/fleet");
  revalidatePath("/dashboard");
  return { success: true };
}
