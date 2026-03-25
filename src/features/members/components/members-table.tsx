"use client";

import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MembershipStatusBadge } from "@/features/members/components/membership-status-badge";
import type { Member } from "@/types/member";
import { cn } from "@/lib/utils";

function formatDate(value: string | undefined): string {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

interface MembersTableProps {
  members: Member[];
  isLoading?: boolean;
  className?: string;
}

export function MembersTable({
  members,
  isLoading = false,
  className,
}: MembersTableProps) {
  if (isLoading) {
    return (
      <div
        className={cn(
          "rounded-lg border border-border bg-card",
          className
        )}
        role="status"
        aria-busy="true"
        aria-label="Cargando lista de miembros"
      >
        <div className="flex flex-col gap-0">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 border-b border-border p-4 last:border-0"
            >
              <div className="h-5 w-32 animate-pulse rounded bg-muted" />
              <div className="h-5 w-40 animate-pulse rounded bg-muted" />
              <div className="h-5 w-24 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (members.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card overflow-hidden",
        className
      )}
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Nombre</TableHead>
            <TableHead className="hidden sm:table-cell">Email</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="hidden md:table-cell">Fin membresía</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => (
            <TableRow key={member.id}>
              <TableCell className="font-medium">
                <Link
                  href={`/dashboard/members/${member.id}`}
                  className="text-primary hover:underline"
                >
                  {member.lastName}, {member.firstName}
                </Link>
              </TableCell>
              <TableCell className="hidden sm:table-cell text-muted-foreground">
                {member.email}
              </TableCell>
              <TableCell>
                <MembershipStatusBadge status={member.membershipStatus} />
              </TableCell>
              <TableCell className="hidden md:table-cell text-muted-foreground">
                {formatDate(member.membershipEndsAt)}
              </TableCell>
              <TableCell className="text-right">
                <Link
                  href={`/dashboard/members/${member.id}/edit`}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Editar
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
