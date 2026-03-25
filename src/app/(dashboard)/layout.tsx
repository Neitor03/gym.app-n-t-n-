import { redirect } from "next/navigation";
import { getMockSession } from "@/lib/auth-server";
import { navigationConfig } from "@/config/navigation";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import type { UserRole } from "@/types/user";

const VALID_ROLES: UserRole[] = ["admin", "secretary", "trainer", "member"];

function isValidRole(role: string): role is UserRole {
  return VALID_ROLES.includes(role as UserRole);
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = getMockSession();
  if (!session?.user) {
    redirect("/login");
  }
  const { user } = session;
  if (!user.id || !user.email || !user.role || !isValidRole(user.role)) {
    redirect("/login");
  }
  // Trainers use the dedicated /trainer area; redirect if they land on dashboard.
  if (user.role === "trainer") {
    redirect("/trainer");
  }
  const navItems = navigationConfig[user.role] ?? navigationConfig.member;
  return (
    <DashboardShell user={user} navItems={navItems}>
      {children}
    </DashboardShell>
  );
}
