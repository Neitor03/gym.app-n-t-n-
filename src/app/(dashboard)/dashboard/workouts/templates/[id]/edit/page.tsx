import { DashboardTemplateEditClient } from "@/features/workouts-trainer/components/dashboard-template-edit-client";

export default function EditTemplatePage({ params }: { params: { id: string } }) {
  return <DashboardTemplateEditClient templateId={params.id} />;
}
