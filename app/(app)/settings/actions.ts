"use server";

import { revalidatePath } from "next/cache";
import { setPermission, type Role } from "@/lib/db";

export async function updatePermissionAction(formData: FormData) {
  const role = formData.get("role") as Role;
  const module = formData.get("module") as string;
  const level = formData.get("level") as string;
  setPermission(role, module, level);
  revalidatePath("/settings");
}
