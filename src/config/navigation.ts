import type { NavConfig } from "@/types/navigation";

/**
 * Role-based navigation configuration.
 * Centralized so role logic is not scattered across components.
 */
export const navigationConfig: NavConfig = {
  admin: [
    { label: "Inicio", href: "/dashboard", icon: "layout-dashboard" },
    { label: "Miembros", href: "/dashboard/members", icon: "users" },
    { label: "Entrenamientos", href: "/dashboard/workouts", icon: "dumbbell" },
    { label: "Asistencia", href: "/dashboard/attendance", icon: "clipboard-check" },
    { label: "Membresías", href: "/dashboard/memberships", icon: "credit-card" },
    { label: "Pagos", href: "/dashboard/payments", icon: "wallet" },
    { label: "Progreso", href: "/dashboard/progress", icon: "trending-up" },
    { label: "Clases", href: "/dashboard/classes", icon: "calendar" },
    { label: "Mensajes", href: "/dashboard/messages", icon: "message-square" },
    { label: "Perfil", href: "/dashboard/profile", icon: "user" },
  ],
  secretary: [
    { label: "Inicio", href: "/dashboard", icon: "layout-dashboard" },
    { label: "Miembros", href: "/dashboard/members", icon: "users" },
    { label: "Asistencia", href: "/dashboard/attendance", icon: "clipboard-check" },
    { label: "Membresías", href: "/dashboard/memberships", icon: "credit-card" },
    { label: "Pagos", href: "/dashboard/payments", icon: "wallet" },
    { label: "Mensajes", href: "/dashboard/messages", icon: "message-square" },
    { label: "Perfil", href: "/dashboard/profile", icon: "user" },
  ],
  trainer: [
    { label: "Inicio", href: "/trainer", icon: "layout-dashboard" },
    { label: "Mis plantillas", href: "/trainer/templates", icon: "dumbbell" },
    { label: "Mis alumnos", href: "/trainer/students", icon: "users" },
    { label: "Planes asignados", href: "/trainer/assigned", icon: "clipboard-check" },
    { label: "Perfil", href: "/trainer/profile", icon: "user" },
  ],
  member: [
    { label: "Inicio", href: "/dashboard", icon: "layout-dashboard" },
    { label: "Mi plan", href: "/dashboard/workouts", icon: "dumbbell" },
    { label: "Progreso", href: "/dashboard/progress", icon: "trending-up" },
    { label: "Pagos", href: "/dashboard/payments", icon: "wallet" },
    { label: "Membresía", href: "/dashboard/memberships", icon: "credit-card" },
    { label: "Clases", href: "/dashboard/classes", icon: "calendar" },
    { label: "Perfil", href: "/dashboard/profile", icon: "user" },
  ],
};
