"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { RoleBadge } from "@/components/shared/role-badge";
import { logoutAction } from "@/lib/auth-actions";
import type { User } from "@/types/user";

interface AppHeaderProps {
  user: User | null | undefined;
  sidebarOpen?: boolean;
  onMenuClick?: () => void;
  className?: string;
}

export function AppHeader({
  user,
  sidebarOpen,
  onMenuClick,
  className,
}: AppHeaderProps) {
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      const result = await logoutAction();
      const redirectTo = result?.redirectTo ?? "/";
      window.location.href = redirectTo;
    } catch {
      setLoggingOut(false);
    }
  }

  return (
    <header
      className={cn(
        "flex h-14 shrink-0 items-center gap-4 border-b border-border bg-card px-4",
        className
      )}
      role="banner"
    >
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={onMenuClick}
        aria-label={sidebarOpen ? "Cerrar menú" : "Abrir menú"}
      >
        <Icon name="menu" size={20} />
      </Button>
      <div className="flex-1" />
      <div className="flex items-center gap-3">
        {user?.role != null && <RoleBadge role={user.role} />}
        {user?.name != null && (
          <Link
            href={user.role === "trainer" ? "/trainer/profile" : "/dashboard/profile"}
            className="text-sm font-medium text-foreground hover:underline"
          >
            {user.name}
          </Link>
        )}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut ? "Saliendo…" : "Cerrar sesión"}
        </Button>
      </div>
    </header>
  );
}
