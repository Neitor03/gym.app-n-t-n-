"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { AppSidebar } from "@/components/shared/app-sidebar";
import { AppHeader } from "@/components/shared/app-header";
import type { User } from "@/types/user";
import type { NavItem } from "@/types/navigation";

interface DashboardShellProps {
  user: User;
  navItems: NavItem[];
  children: React.ReactNode;
}

export function DashboardShell({
  user,
  navItems,
  children,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:block">
        <AppSidebar items={navItems} />
      </div>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Cerrar menú"
        />
      )}
      {/* Mobile sidebar panel */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-56 transform transition-transform duration-200 ease-in-out md:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <AppSidebar items={navItems} />
      </div>
      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <AppHeader
          user={user}
          sidebarOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen((v) => !v)}
        />
        <main
          className="flex-1 overflow-y-auto p-4 md:p-6"
          id="main-content"
          role="main"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
