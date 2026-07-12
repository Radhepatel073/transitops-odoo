import { auth } from "@/auth";
import AppShell from "@/components/AppShell";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const role = (session?.user?.role ?? "dispatcher") as any;
  const name = session?.user?.name ?? "Guest";

  return (
    <AppShell role={role} name={name}>
      {children}
    </AppShell>
  );
}
