"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { assignTemplateToMember } from "@/lib/mock-db";
import type { WorkoutTemplate } from "@/types/workout";

type MemberOption = { id: string; label: string };

export function AssignTemplateForm({
  members,
  templates,
}: {
  members: MemberOption[];
  templates: WorkoutTemplate[];
}) {
  const [memberId, setMemberId] = useState("");
  const [templateId, setTemplateId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!memberId || !templateId) return;
    setSubmitting(true);
    const assignment = assignTemplateToMember(memberId, templateId);
    setSubmitting(false);
    if (assignment) router.push(`/dashboard/workouts/assigned/${assignment.id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-4">
      <div>
        <Label htmlFor="member">Miembro</Label>
        <select
          id="member"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
          className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          required
        >
          <option value="">Selecciona un miembro</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>{m.label}</option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="template">Plantilla</Label>
        <select
          id="template"
          value={templateId}
          onChange={(e) => setTemplateId(e.target.value)}
          className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          required
        >
          <option value="">Selecciona una plantilla</option>
          {templates.map((t) => (
            <option key={t.id} value={t.id}>{t.planName}</option>
          ))}
        </select>
      </div>
      <p className="text-sm text-muted-foreground">
        Se creará una copia del plan para este miembro. Podrás editarla después sin modificar la plantilla original.
      </p>
      <Button type="submit" disabled={submitting}>
        {submitting ? "Asignando…" : "Asignar plantilla"}
      </Button>
    </form>
  );
}
