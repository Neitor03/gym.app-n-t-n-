/**
 * Workout template: reusable plan created by trainer.
 * Editing a template does not change any assigned plan.
 */
export interface TemplateExercise {
  name: string;
  sets: number;
  reps: string;
  restSeconds?: number;
}

export interface TemplateDay {
  day: string;
  focus: string;
  exercises: TemplateExercise[];
}

/** Aliases for clearer domain naming (template = workout structure). */
export type WorkoutExercise = TemplateExercise;
export type WorkoutDay = TemplateDay;

export interface WorkoutTemplate {
  id: string;
  planName: string;
  goal: string;
  trainingDaysPerWeek: number;
  week: TemplateDay[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Assigned workout plan: a copy of a template assigned to one member.
 * Editing this copy does NOT modify the original template.
 */
export type AssignedPlanStatus = "active" | "paused" | "completed";

export interface AssignedPlanExercise {
  name: string;
  sets: number;
  reps: string;
  restSeconds?: number;
  status: "done" | "pending";
}

export interface AssignedPlanDay {
  day: string;
  focus: string;
  exercises: AssignedPlanExercise[];
}

/** Plan content stored on the assignment (independent copy). */
export interface AssignedPlanContent {
  planName: string;
  goal: string;
  nextSession: string;
  completedThisWeek: number;
  totalSessions: number;
  week: AssignedPlanDay[];
}

export interface AssignedWorkoutPlan {
  id: string;
  templateId: string;
  memberId: string;
  /** Trainer who created this assignment. Used to filter "Planes asignados" per trainer. */
  trainerId: string;
  assignedAt: string;
  status: AssignedPlanStatus;
  /** Full copy of plan data; edits apply only to this copy. */
  plan: AssignedPlanContent;
}
