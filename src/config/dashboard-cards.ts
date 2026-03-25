import type { UserRole } from "@/types/user";
import type { DashboardCard } from "@/types/dashboard";

/**
 * Role-based dashboard cards for the home page.
 * Centralized so dashboard content is easy to extend per role.
 */
export const dashboardCardsByRole: Record<UserRole, DashboardCard[]> = {
  admin: [
    { id: "admin-1", title: "Miembros activos", value: "—", subtitle: "Total activos", trend: "neutral" },
    { id: "admin-2", title: "Membresías por vencer", value: "—", subtitle: "Próximos 30 días", trend: "neutral" },
    { id: "admin-3", title: "Ingresos del mes", value: "—", subtitle: "Revenue", trend: "neutral" },
    { id: "admin-4", title: "Asistencia hoy", value: "—", subtitle: "Check-ins", trend: "neutral" },
  ],
  secretary: [
    { id: "sec-1", title: "Check-ins hoy", value: "—", subtitle: "Asistencia", trend: "neutral" },
    { id: "sec-2", title: "Pagos pendientes", value: "—", subtitle: "Por cobrar", trend: "neutral" },
    { id: "sec-3", title: "Planes por vencer", value: "—", subtitle: "Próximos 7 días", trend: "neutral" },
  ],
  trainer: [
    { id: "trainer-1", title: "Alumnos asignados", value: "—", subtitle: "Total", trend: "neutral" },
    { id: "trainer-2", title: "Planes pendientes", value: "—", subtitle: "Por asignar", trend: "neutral" },
    { id: "trainer-3", title: "Progreso reciente", value: "—", subtitle: "Actualizaciones", trend: "neutral" },
  ],
  member: [
    { id: "member-1", title: "Rutina actual", value: "—", subtitle: "Plan activo", trend: "neutral" },
    { id: "member-2", title: "Próximo pago", value: "—", subtitle: "Fecha", trend: "neutral" },
    { id: "member-3", title: "Racha de asistencia", value: "—", subtitle: "Días seguidos", trend: "neutral" },
    { id: "member-4", title: "Objetivos", value: "—", subtitle: "En progreso", trend: "neutral" },
  ],
};
