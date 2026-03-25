import { redirect } from "next/navigation";
import { getMockSession } from "@/lib/auth-server";
import { navigationConfig } from "@/config/navigation";
import { DashboardShell } from "@/components/shared/dashboard-shell";

/**
 * Trainer area: only users with role `trainer` can access routes under (trainer).
 * Redirects to login if unauthenticated, to /dashboard if not a trainer.
 */
export default function TrainerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = getMockSession();
  if (!session?.user) {
    redirect("/login");
  }
  if (session.user.role !== "trainer") {
    redirect("/dashboard");
  }
  const navItems = navigationConfig.trainer;
  return (
    <DashboardShell user={session.user} navItems={navItems}>
      {children}
    </DashboardShell>
  );
}
