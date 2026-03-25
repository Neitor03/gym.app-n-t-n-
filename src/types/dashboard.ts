/**
 * Structure for dashboard stat/summary cards.
 * Used for role-aware dashboard home content.
 */
export interface DashboardCard {
  id: string;
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: "up" | "down" | "neutral";
}
