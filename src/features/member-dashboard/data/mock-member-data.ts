/**
 * Centralized mock data for the logged-in member.
 * Used by the member dashboard and by member-facing detail pages (workouts, progress, payments, memberships, classes, profile).
 * Keeps dashboard summaries and detail pages consistent.
 */

// --- Workouts ---
export type MemberExerciseStatus = "done" | "pending";

export interface MemberWorkoutExercise {
  name: string;
  sets: number;
  reps: string;
  status: MemberExerciseStatus;
}

export interface MemberWorkoutDay {
  day: string;
  focus: string;
  exercises: MemberWorkoutExercise[];
}

export interface MemberWorkoutPlan {
  planName: string;
  goal: string;
  nextSession: string;
  completedThisWeek: number;
  totalSessions: number;
  week: MemberWorkoutDay[];
}

// --- Memberships ---
export type MembershipPlanType = "1month" | "3months" | "6months" | "yearly";
export type AttendanceModality = "2xweek" | "3xweek" | "unlimited";

export interface MemberMembershipDetail {
  planName: string;
  planType: MembershipPlanType;
  attendance: AttendanceModality;
  status: "active" | "expired" | "pending";
  startDate: string;
  validUntil: string;
}

// --- Payments ---
export type MemberPaymentStatus = "paid" | "pending" | "failed" | "overdue";

export interface MemberPaymentEntry {
  date: string;
  amount: string;
  status: MemberPaymentStatus;
  description: string;
  type: "membership" | "extra";
  dueDate?: string;
}

export interface MemberPaymentDetail {
  lastPayment: string;
  amount: string;
  nextDue: string;
  history: MemberPaymentEntry[];
  pending: MemberPaymentEntry[];
}

// --- Progress ---
export interface MemberProgressEntry {
  date: string;
  value: string;
  note?: string;
}

export interface MemberProgressDetail {
  goal: string;
  current: string;
  unit: string;
  monthlyObjective: string;
  monthlyStatus: "on_track" | "behind" | "ahead";
  recentMetrics: MemberProgressEntry[];
}

// --- Classes ---
export interface MemberClassEntry {
  name: string;
  date: string;
  time: string;
  coach: string;
  room: string;
  booked?: boolean;
}

export interface MemberClassesDetail {
  nextClass: string;
  time: string;
  room: string;
  upcoming: MemberClassEntry[];
  available: MemberClassEntry[];
}

// --- Single source of truth: current member mock data ---

export const mockMemberWorkoutPlan: MemberWorkoutPlan = {
  planName: "Plan fuerza 3 días",
  goal: "Aumentar fuerza y masa muscular en tren superior e inferior",
  nextSession: "Lunes - Pecho + bíceps",
  completedThisWeek: 1,
  totalSessions: 3,
  week: [
    {
      day: "Lunes",
      focus: "Pecho + bíceps",
      exercises: [
        { name: "Press banca", sets: 4, reps: "8-10", status: "done" },
        { name: "Press inclinado mancuernas", sets: 3, reps: "10-12", status: "done" },
        { name: "Curl bíceps barra", sets: 3, reps: "8-10", status: "pending" },
        { name: "Curl martillo", sets: 3, reps: "10-12", status: "pending" },
      ],
    },
    {
      day: "Miércoles",
      focus: "Espalda + tríceps",
      exercises: [
        { name: "Dominadas asistidas", sets: 4, reps: "6-8", status: "pending" },
        { name: "Remo con barra", sets: 3, reps: "8-10", status: "pending" },
        { name: "Fondos en paralelas asistidos", sets: 3, reps: "8-10", status: "pending" },
        { name: "Extensión tríceps polea", sets: 3, reps: "12-15", status: "pending" },
      ],
    },
    {
      day: "Viernes",
      focus: "Piernas + core",
      exercises: [
        { name: "Sentadilla libre", sets: 4, reps: "6-8", status: "pending" },
        { name: "Prensa de piernas", sets: 3, reps: "10-12", status: "pending" },
        { name: "Peso muerto rumano", sets: 3, reps: "8-10", status: "pending" },
        { name: "Plancha", sets: 3, reps: "30-40s", status: "pending" },
      ],
    },
  ],
};

export const mockMemberMembershipDetail: MemberMembershipDetail = {
  planName: "Membresía fuerza 3 meses",
  planType: "3months",
  attendance: "3xweek",
  status: "active",
  startDate: "6 Ene 2025",
  validUntil: "6 Abr 2025",
};

export const mockMemberPaymentDetail: MemberPaymentDetail = {
  lastPayment: "6 Mar 2025",
  amount: "49,00 €",
  nextDue: "6 Abr 2025",
  history: [
    {
      date: "6 Mar 2025",
      amount: "49,00 €",
      status: "paid",
      description: "Mensualidad Marzo",
      type: "membership",
    },
    {
      date: "20 Feb 2025",
      amount: "8,00 €",
      status: "paid",
      description: "Suplemento proteína",
      type: "extra",
    },
    {
      date: "6 Feb 2025",
      amount: "49,00 €",
      status: "paid",
      description: "Mensualidad Febrero",
      type: "membership",
    },
    {
      date: "8 Ene 2025",
      amount: "49,00 €",
      status: "paid",
      description: "Mensualidad Enero",
      type: "membership",
    },
  ],
  pending: [
    {
      date: "Hoy",
      amount: "2,00 €",
      status: "pending",
      description: "Agua",
      type: "extra",
      dueDate: "Próximo pago de membresía",
    },
    {
      date: "Ayer",
      amount: "5,00 €",
      status: "overdue",
      description: "Barrita energética",
      type: "extra",
      dueDate: "Pendiente de cobrar en recepción o tarjeta virtual",
    },
  ],
};

export const mockMemberProgressDetail: MemberProgressDetail = {
  goal: "Perder 5 kg",
  current: "−2,3 kg",
  unit: "peso",
  monthlyObjective: "−1 kg este mes",
  monthlyStatus: "on_track",
  recentMetrics: [
    { date: "6 Mar 2025", value: "72,3 kg", note: "Peso semanal" },
    { date: "27 Feb 2025", value: "72,8 kg", note: "Peso semanal" },
    { date: "20 Feb 2025", value: "73,1 kg", note: "Peso semanal" },
    { date: "13 Feb 2025", value: "73,5 kg", note: "Peso semanal" },
  ],
};

export const mockMemberClassesDetail: MemberClassesDetail = {
  nextClass: "Yoga",
  time: "Mañana 10:00",
  room: "Sala 2",
  upcoming: [
    { name: "Yoga", date: "Mañana", time: "10:00", coach: "Laura M.", room: "Sala 2", booked: true },
    { name: "HIIT", date: "Viernes 7 Mar", time: "18:00", coach: "Carlos R.", room: "Sala 1", booked: true },
  ],
  available: [
    { name: "Yoga", date: "Mañana", time: "10:00", coach: "Laura M.", room: "Sala 2" },
    { name: "HIIT", date: "Viernes 7 Mar", time: "18:00", coach: "Carlos R.", room: "Sala 1" },
    { name: "Pilates", date: "Sábado 8 Mar", time: "11:00", coach: "Ana G.", room: "Sala 2" },
    { name: "Spinning", date: "Lunes 10 Mar", time: "19:00", coach: "Carlos R.", room: "Sala Spinning" },
  ],
};
