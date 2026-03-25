"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { MemberFilters } from "@/features/members/components/member-filters";
import { MembersTable } from "@/features/members/components/members-table";
import { fetchMembersList } from "@/features/members/data/mock-members";
import type { Member, MemberListFilters } from "@/types/member";

export function MembersListClient() {
  const router = useRouter();
  const [filters, setFilters] = useState<MemberListFilters>({
    sortBy: "joinedAt",
    sortOrder: "desc",
  });
  const [data, setData] = useState<{ items: Member[]; total: number } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await fetchMembersList({
        search: filters.search,
        status: filters.status,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
        page: 1,
        pageSize: 20,
      });
      setData({ items: result.items, total: result.total });
    } finally {
      setIsLoading(false);
    }
  }, [filters.search, filters.status, filters.sortBy, filters.sortOrder]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Miembros"
        subtitle="Gestiona los miembros del gimnasio"
      >
        <Button onClick={() => router.push("/dashboard/members/new")}>
          Nuevo miembro
        </Button>
      </DashboardPageHeader>

      <MemberFilters
        filters={filters}
        onFiltersChange={setFilters}
        isLoading={isLoading}
      />

      {data && data.items.length === 0 && !isLoading ? (
        <EmptyState
          title="No hay miembros"
          description={
            filters.search || filters.status
              ? "No se encontraron resultados con los filtros aplicados."
              : "Aún no hay miembros dados de alta. Crea el primero."
          }
        >
          {filters.search || filters.status ? (
            <Button
              variant="outline"
              onClick={() =>
                setFilters({ sortBy: "joinedAt", sortOrder: "desc" })
              }
            >
              Limpiar filtros
            </Button>
          ) : (
            <Button onClick={() => router.push("/dashboard/members/new")}>
              Nuevo miembro
            </Button>
          )}
        </EmptyState>
      ) : (
        <>
          {data && data.total > 0 && (
            <p className="text-sm text-muted-foreground">
              {data.total} {data.total === 1 ? "miembro" : "miembros"}
            </p>
          )}
          <MembersTable members={data?.items ?? []} isLoading={isLoading} />
        </>
      )}
    </div>
  );
}
