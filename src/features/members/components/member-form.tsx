"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CreateMemberPayload } from "@/types/member";

export type MemberFormValues = CreateMemberPayload;

interface MemberFormProps {
  mode: "create" | "edit";
  initialValues?: Partial<MemberFormValues>;
  onSubmit: (values: MemberFormValues) => Promise<void>;
  onCancel: () => void;
}

const defaultValues: MemberFormValues = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  dateOfBirth: "",
};

export function MemberForm({
  mode,
  initialValues,
  onSubmit,
  onCancel,
}: MemberFormProps) {
  const [values, setValues] = useState<MemberFormValues>({
    ...defaultValues,
    ...initialValues,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof MemberFormValues) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al guardar");
    } finally {
      setIsSubmitting(false);
    }
  };

  const title = mode === "create" ? "Nuevo miembro" : "Editar miembro";
  const description =
    mode === "create"
      ? "Completa los datos para dar de alta un nuevo miembro."
      : "Modifica los datos del miembro.";

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">Nombre</Label>
              <Input
                id="firstName"
                value={values.firstName}
                onChange={handleChange("firstName")}
                placeholder="Ej. Ana"
                required
                disabled={isSubmitting}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Apellidos</Label>
              <Input
                id="lastName"
                value={values.lastName}
                onChange={handleChange("lastName")}
                placeholder="Ej. García López"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={values.email}
              onChange={handleChange("email")}
              placeholder="ejemplo@email.com"
              required
              disabled={mode === "edit" || isSubmitting}
              aria-describedby={mode === "edit" ? "email-help" : undefined}
            />
            {mode === "edit" && (
              <p id="email-help" className="text-xs text-muted-foreground">
                El email no se puede modificar.
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Teléfono</Label>
            <Input
              id="phone"
              type="tel"
              value={values.phone ?? ""}
              onChange={handleChange("phone")}
              placeholder="+34 600 000 000"
              disabled={isSubmitting}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dateOfBirth">Fecha de nacimiento</Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={values.dateOfBirth ?? ""}
              onChange={handleChange("dateOfBirth")}
              disabled={isSubmitting}
            />
          </div>
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
          <div className="flex flex-wrap gap-2 pt-2">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Guardando…" : mode === "create" ? "Crear" : "Guardar"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
