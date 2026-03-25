"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import type { NavItem } from "@/types/navigation";

interface AppSidebarProps {
  items: NavItem[];
  className?: string;
}

export function AppSidebar({ items, className }: AppSidebarProps) {
  const pathname = usePathname();
  const navItems = items ?? [];

  return (
    <aside
      className={cn(
        "flex h-full w-56 flex-col border-r border-border bg-card",
        className
      )}
      aria-label="Navegación principal"
    >
      <nav className="flex flex-1 flex-col gap-1 p-3" role="navigation">
        {navItems.map((item) => {
          const isExactOnly = item.href === "/dashboard" || item.href === "/trainer";
          const isActive =
            pathname === item.href ||
            (!isExactOnly && pathname.startsWith(item.href + "/"));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              {item.icon && (
                <Icon name={item.icon} size={18} className="shrink-0" />
              )}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
