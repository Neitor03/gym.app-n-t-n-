/**
 * Centralized localStorage-based mock database for gym app data.
 * Key: gymapp:mockdb
 * Auth/session remains separate (cookies) and is NOT stored here.
 * Only use from client components (typeof window !== 'undefined').
 */
import type {
  WorkoutTemplate,
  AssignedWorkoutPlan,
  AssignedPlanContent,
  AssignedPlanDay,
  AssignedPlanExercise,
} from "@/types/workout";

export const MOCK_DB_KEY = "gymapp:mockdb";

export type MemberCompletionState = Record<string, "done" | "pending">;

export interface GymMockDb {
  templates: WorkoutTemplate[];
  assignedPlans: AssignedWorkoutPlan[];
  memberCompletion: Record<string, MemberCompletionState>;
}

const DEMO_TRAINER_ID = "mock-trainer-1";

function seedTemplates(): WorkoutTemplate[] {
  return [
    {
      id: "tpl-1",
      planName: "Plan fuerza 3 días",
      goal: "Aumentar fuerza y masa muscular en tren superior e inferior",
      trainingDaysPerWeek: 3,
      week: [
        { day: "Lunes", focus: "Pecho + bíceps", exercises: [{ name: "Press banca", sets: 4, reps: "8-10" }, { name: "Press inclinado mancuernas", sets: 3, reps: "10-12" }, { name: "Curl bíceps barra", sets: 3, reps: "8-10" }, { name: "Curl martillo", sets: 3, reps: "10-12" }] },
        { day: "Miércoles", focus: "Espalda + tríceps", exercises: [{ name: "Dominadas asistidas", sets: 4, reps: "6-8" }, { name: "Remo con barra", sets: 3, reps: "8-10" }, { name: "Fondos en paralelas asistidos", sets: 3, reps: "8-10" }, { name: "Extensión tríceps polea", sets: 3, reps: "12-15" }] },
        { day: "Viernes", focus: "Piernas + core", exercises: [{ name: "Sentadilla libre", sets: 4, reps: "6-8" }, { name: "Prensa de piernas", sets: 3, reps: "10-12" }, { name: "Peso muerto rumano", sets: 3, reps: "8-10" }, { name: "Plancha", sets: 3, reps: "30-40s" }] },
      ],
      createdAt: "2025-01-10T10:00:00Z",
      updatedAt: "2025-01-10T10:00:00Z",
    },
    {
      id: "tpl-2",
      planName: "Plan resistencia 4 días",
      goal: "Mejorar resistencia y tono",
      trainingDaysPerWeek: 4,
      week: [
        { day: "Lunes", focus: "Full body", exercises: [{ name: "Circuito 1", sets: 3, reps: "12-15" }] },
        { day: "Martes", focus: "Cardio", exercises: [{ name: "Cinta 30 min", sets: 1, reps: "30 min" }] },
        { day: "Jueves", focus: "Full body", exercises: [{ name: "Circuito 2", sets: 3, reps: "12-15" }] },
        { day: "Viernes", focus: "Estabilidad", exercises: [{ name: "Core + estiramiento", sets: 1, reps: "20 min" }] },
      ],
      createdAt: "2025-02-01T09:00:00Z",
      updatedAt: "2025-02-01T09:00:00Z",
    },
  ];
}

function templateToAssignedContent(tpl: WorkoutTemplate): AssignedPlanContent {
  const week: AssignedPlanDay[] = tpl.week.map((d) => ({
    day: d.day,
    focus: d.focus,
    exercises: d.exercises.map(
      (e): AssignedPlanExercise => ({ name: e.name, sets: e.sets, reps: e.reps, restSeconds: e.restSeconds, status: "pending" })
    ),
  }));
  const firstDay = week[0];
  return {
    planName: tpl.planName,
    goal: tpl.goal,
    nextSession: firstDay ? `${firstDay.day} - ${firstDay.focus}` : "",
    completedThisWeek: 0,
    totalSessions: tpl.trainingDaysPerWeek,
    week,
  };
}

function seedAssignedPlans(templates: WorkoutTemplate[]): AssignedWorkoutPlan[] {
  const tpl = templates[0];
  if (!tpl) return [];
  const plan = templateToAssignedContent(tpl);
  plan.week[0].exercises[0].status = "done";
  plan.week[0].exercises[1].status = "done";
  plan.completedThisWeek = 1;
  return [
    {
      id: "asn-demo-1",
      templateId: tpl.id,
      memberId: "mock-member-1",
      trainerId: DEMO_TRAINER_ID,
      assignedAt: "2025-03-01T10:00:00Z",
      status: "active",
      plan,
    },
  ];
}

function seedDb(): GymMockDb {
  const templates = seedTemplates();
  return {
    templates,
    assignedPlans: seedAssignedPlans(templates),
    memberCompletion: {},
  };
}

function isClient(): boolean {
  return typeof window !== "undefined";
}

/** Reads the full mock db from localStorage. Returns seed only when empty or invalid. Never overwrites persisted data. */
export function getMockDb(): GymMockDb {
  if (!isClient()) return seedDb();
  try {
    const raw = localStorage.getItem(MOCK_DB_KEY);
    if (!raw) return seedDb();
    const parsed = JSON.parse(raw) as GymMockDb;
    if (!parsed.templates || !Array.isArray(parsed.templates)) return seedDb();
    if (!parsed.assignedPlans || !Array.isArray(parsed.assignedPlans)) return seedDb();
    if (!parsed.memberCompletion || typeof parsed.memberCompletion !== "object") parsed.memberCompletion = {};
    return parsed;
  } catch {
    return seedDb();
  }
}

/** Writes the full mock db to localStorage. */
export function setMockDb(db: GymMockDb): void {
  if (!isClient()) return;
  try {
    localStorage.setItem(MOCK_DB_KEY, JSON.stringify(db));
  } catch {
    // ignore
  }
}

function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// --- Templates ---

export function getTemplates(): WorkoutTemplate[] {
  return [...getMockDb().templates];
}

export function getTemplateById(id: string): WorkoutTemplate | undefined {
  return getMockDb().templates.find((t) => t.id === id);
}

export function saveTemplate(data: Omit<WorkoutTemplate, "id" | "createdAt" | "updatedAt">): WorkoutTemplate {
  const db = getMockDb();
  const now = new Date().toISOString();
  const tpl: WorkoutTemplate = {
    ...data,
    id: generateId("tpl"),
    createdAt: now,
    updatedAt: now,
  };
  db.templates.push(tpl);
  setMockDb(db);
  return tpl;
}

export function updateTemplate(id: string, data: Partial<Omit<WorkoutTemplate, "id" | "createdAt">>): WorkoutTemplate | null {
  const db = getMockDb();
  const i = db.templates.findIndex((t) => t.id === id);
  if (i === -1) return null;
  db.templates[i] = {
    ...db.templates[i],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  setMockDb(db);
  return db.templates[i];
}

export function duplicateTemplate(id: string): WorkoutTemplate | null {
  const db = getMockDb();
  const tpl = db.templates.find((t) => t.id === id);
  if (!tpl) return null;
  const copy: WorkoutTemplate = {
    ...JSON.parse(JSON.stringify(tpl)),
    id: generateId("tpl"),
    planName: `${tpl.planName} (copia)`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  db.templates.push(copy);
  setMockDb(db);
  return copy;
}

// --- Assigned plans ---

export function getAssignedPlans(): AssignedWorkoutPlan[] {
  return [...getMockDb().assignedPlans];
}

export function getAssignedPlansByTrainer(trainerId: string): AssignedWorkoutPlan[] {
  return getMockDb().assignedPlans.filter((a) => a.trainerId === trainerId);
}

export function getAssignedPlanById(id: string): AssignedWorkoutPlan | undefined {
  return getMockDb().assignedPlans.find((a) => a.id === id);
}

export function getAssignedPlanForMember(memberId: string): AssignedWorkoutPlan | undefined {
  return getMockDb().assignedPlans.find((a) => a.memberId === memberId && a.status === "active");
}

export function assignTemplateToMember(
  memberId: string,
  templateId: string,
  assignedAt?: string,
  trainerId?: string
): AssignedWorkoutPlan | null {
  const db = getMockDb();
  const tpl = db.templates.find((t) => t.id === templateId);
  if (!tpl) return null;
  const plan = templateToAssignedContent(tpl);
  const assignment: AssignedWorkoutPlan = {
    id: generateId("asn"),
    templateId: tpl.id,
    memberId,
    trainerId: trainerId ?? DEMO_TRAINER_ID,
    assignedAt: assignedAt ?? new Date().toISOString(),
    status: "active",
    plan,
  };
  db.assignedPlans.push(assignment);
  setMockDb(db);
  return assignment;
}

export function updateAssignedPlan(id: string, planData: Partial<AssignedPlanContent>): AssignedWorkoutPlan | null {
  const db = getMockDb();
  const i = db.assignedPlans.findIndex((a) => a.id === id);
  if (i === -1) return null;
  db.assignedPlans[i] = {
    ...db.assignedPlans[i],
    plan: { ...db.assignedPlans[i].plan, ...planData },
  };
  setMockDb(db);
  return db.assignedPlans[i];
}

export function saveAssignedPlanContent(id: string, plan: AssignedPlanContent): AssignedWorkoutPlan | null {
  const db = getMockDb();
  const i = db.assignedPlans.findIndex((a) => a.id === id);
  if (i === -1) return null;
  db.assignedPlans[i] = { ...db.assignedPlans[i], plan };
  setMockDb(db);
  return db.assignedPlans[i];
}

// --- Member completion (for fallback plan when no assigned plan) ---

export function getMemberCompletion(memberId: string): MemberCompletionState {
  const db = getMockDb();
  return db.memberCompletion[memberId] ? { ...db.memberCompletion[memberId] } : {};
}

export function saveMemberCompletion(memberId: string, state: MemberCompletionState): void {
  const db = getMockDb();
  db.memberCompletion[memberId] = state;
  setMockDb(db);
}
