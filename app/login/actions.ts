"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { getUserByEmail } from "@/lib/db";

export async function loginAction(
  _prevState: { error?: string } | undefined,
  formData: FormData
): Promise<{ error?: string }> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const role = formData.get("role") as string;

  const existing = getUserByEmail(email);
  if (existing && role && existing.role !== role) {
    return { error: `That account is registered as ${existing.role.replace("_", " ")}, not ${role.replace("_", " ")}.` };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/dashboard",
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return { error: "Invalid credentials. Please check your email and password." };
    }
    // NEXT_REDIRECT is thrown by signIn on success — rethrow so the redirect happens.
    throw err;
  }

  return {};
}
