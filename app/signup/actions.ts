"use server";

import bcrypt from "bcryptjs";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { getUserByEmail, addUser, type Role } from "@/lib/db";

const validRoles: Role[] = ["fleet_manager", "dispatcher", "safety_officer", "financial_analyst"];

export async function signUpAction(
  _prevState: { error?: string } | undefined,
  formData: FormData
): Promise<{ error?: string }> {
  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;
  const role = formData.get("role") as Role;

  if (!name || !email || !password || !role) {
    return { error: "Please fill in all fields." };
  }
  if (!validRoles.includes(role)) {
    return { error: "Please choose a valid role." };
  }
  if (password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }
  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }
  if (getUserByEmail(email)) {
    return { error: "An account with this email already exists." };
  }

  const password_hash = bcrypt.hashSync(password, 10);
  addUser({ email, password_hash, name, role });

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/dashboard",
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return { error: "Account created, but sign-in failed. Please sign in manually." };
    }
    // NEXT_REDIRECT is thrown by signIn on success — rethrow so the redirect happens.
    throw err;
  }

  return {};
}
