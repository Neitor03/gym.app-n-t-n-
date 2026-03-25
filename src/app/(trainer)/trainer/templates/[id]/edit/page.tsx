import { TrainerTemplateEditClient } from "@/features/workouts-trainer/components/trainer-template-edit-client";

export default async function EditTrainerTemplatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TrainerTemplateEditClient templateId={id} />;
}
