/**
 * Re-exports from centralized mock-db (localStorage).
 * Use mock-db directly in client components for workout data.
 */
export {
  getTemplates,
  getTemplateById,
  getAssignedPlans,
  getAssignedPlansByTrainer,
  getAssignedPlanById,
  getAssignedPlanForMember,
  getMemberCompletion,
  updateTemplate,
  duplicateTemplate,
  assignTemplateToMember,
  updateAssignedPlan,
} from "@/lib/mock-db";

export { saveTemplate as createTemplate } from "@/lib/mock-db";
export { saveAssignedPlanContent as setAssignedPlanContent } from "@/lib/mock-db";
export { saveMemberCompletion as setMemberCompletion } from "@/lib/mock-db";
