"use client";

import { useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import type { MemberListFilters, MembershipStatus } from "@/types/member";

interface MemberFiltersProps {
  filters: MemberListFilters;
  onFiltersChange: (f: MemberListFilters) => void;
  isLoading?: boolean;
}

const STATUS_OPTIONS: { value: "" | MembershipStatus; label: string }[] = [
  { value: "", label: "Todos los estados" },
  { value: "active", label: "Activa" },
  { value: "expired", label: "Expirada" },
  { value: "pending", label: "Pendiente" },
  { value: "cancelled", label: "Cancelada" },
];

const SORT_OPTIONS: { value: MemberListFilters["sortBy"]; label: string }[] = [
  { value: "name", label: "Nombre" },
  { value: "joinedAt", label: "Fecha de alta" },
  { value: "membershipEndsAt", label: "Fin de membresía" },
];

export function MemberFilters({
  filters,
  onFiltersChange,
  isLoading = false,
}: MemberFiltersProps) {
  const setSearch = useCallback(
    (search: string) => onFiltersChange({ ...filters, search: search || undefined }),
    [filters, onFiltersChange]
  );
  const setStatus = useCallback(
    (status: string) =>
      onFiltersChange({
        ...filters,
        status: (status as MembershipStatus) || undefined,
      }),
    [filters, onFiltersChange]
  );
  const setSort = useCallback(
    (sortBy: MemberListFilters["sortBy"], sortOrder: "asc" | "desc") =>
      onFiltersChange({ ...filters, sortBy, sortOrder }),
    [filters, onFiltersChange]
  );

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
      <div className="min-w-[200px] flex-1 sm:max-w-xs">
        <Label htmlFor="member-search" className="sr-only">
          Buscar miembros
        </Label>
        <Input
          id="member-search"
          type="search"
          placeholder="Buscar por nombre o email..."
          value={filters.search ?? ""}
          onChange={(e) => setSearch(e.target.value)}
          disabled={isLoading}
          aria-label="Buscar miembros"
        />
      </div>
      <div className="w-full sm:w-auto">
        <Label htmlFor="member-status" className="sr-only">
          Estado de membresía
        </Label>
        <Select
          id="member-status"
          value={filters.status ?? ""}
          onChange={(e) => setStatus(e.target.value)}
          disabled={isLoading}
          aria-label="Filtrar por estado"
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Label htmlFor="member-sort" className="sr-only">
          Ordenar por
        </Label>
        <Select
          id="member-sort"
          value={filters.sortBy ?? "joinedAt"}
          onChange={(e) => {
            const sortBy = e.target.value as MemberListFilters["sortBy"];
            setSort(sortBy, filters.sortOrder ?? "desc");
          }}
          disabled={isLoading}
          className="w-[180px]"
          aria-label="Ordenar por"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>
        <button
          type="button"
          onClick={() =>
            setSort(
              filters.sortBy ?? "joinedAt",
              filters.sortOrder === "asc" ? "desc" : "asc"
            )
          }
          disabled={isLoading}
          className="rounded-md border border-input bg-background px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
          aria-label={filters.sortOrder === "asc" ? "Orden descendente" : "Orden ascendente"}
        >
          {filters.sortOrder === "asc" ? "↑ Asc" : "↓ Desc"}
        </button>
      </div>
    </div>
  );
}
