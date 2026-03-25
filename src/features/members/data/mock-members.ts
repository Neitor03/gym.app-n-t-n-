import type {
  Member,
  MemberWithDetails,
  CreateMemberPayload,
  AttendanceSummary,
  PaymentSummary,
} from "@/types/member";
import { MOCK_USERS } from "@/lib/auth-client";

/** Demo trainer id; members with this trainerId appear in "Mis alumnos" for the demo trainer. */
export const DEMO_TRAINER_ID = "mock-trainer-1";

/**
 * Simulated delay for API-like behavior.
 */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const MOCK_MEMBERS: MemberWithDetails[] = [
  {
    id: "m1",
    trainerId: DEMO_TRAINER_ID,
    email: "ana.garcia@email.com",
    firstName: "Ana",
    lastName: "García",
    phone: "+34 612 000 001",
    dateOfBirth: "1990-05-12",
    joinedAt: "2024-01-15",
    membershipStatus: "active",
    membershipPlanName: "Premium Mensual",
    membershipEndsAt: "2025-04-15",
    attendance: {
      totalCheckIns: 84,
      thisMonth: 12,
      lastCheckIn: "2025-03-04T09:15:00Z",
      streakDays: 5,
    },
    payment: {
      lastPaymentAt: "2025-02-15",
      nextPaymentAt: "2025-03-15",
      lastAmount: 49.99,
      currency: "EUR",
      pendingAmount: 0,
    },
  },
  {
    id: "m2",
    trainerId: DEMO_TRAINER_ID,
    email: "carlos.lopez@email.com",
    firstName: "Carlos",
    lastName: "López",
    phone: "+34 623 111 002",
    joinedAt: "2024-06-01",
    membershipStatus: "active",
    membershipPlanName: "Anual",
    membershipEndsAt: "2025-06-01",
    attendance: {
      totalCheckIns: 45,
      thisMonth: 8,
      lastCheckIn: "2025-03-03T18:30:00Z",
      streakDays: 2,
    },
    payment: {
      lastPaymentAt: "2024-06-01",
      nextPaymentAt: "2025-06-01",
      lastAmount: 399,
      currency: "EUR",
      pendingAmount: 0,
    },
  },
  {
    id: "m3",
    trainerId: DEMO_TRAINER_ID,
    email: "maria.martin@email.com",
    firstName: "María",
    lastName: "Martín",
    joinedAt: "2024-09-20",
    membershipStatus: "expired",
    membershipPlanName: "Básico",
    membershipEndsAt: "2025-01-20",
    attendance: {
      totalCheckIns: 28,
      thisMonth: 0,
      lastCheckIn: "2025-01-18T10:00:00Z",
      streakDays: 0,
    },
    payment: {
      lastPaymentAt: "2024-09-20",
      nextPaymentAt: undefined,
      lastAmount: 29.99,
      currency: "EUR",
      pendingAmount: 0,
    },
  },
  {
    id: "m4",
    trainerId: DEMO_TRAINER_ID,
    email: "javier.rodriguez@email.com",
    firstName: "Javier",
    lastName: "Rodríguez",
    phone: "+34 634 222 003",
    dateOfBirth: "1985-11-08",
    joinedAt: "2025-02-01",
    membershipStatus: "pending",
    membershipPlanName: "Premium Mensual",
    membershipEndsAt: undefined,
    attendance: {
      totalCheckIns: 0,
      thisMonth: 0,
      streakDays: 0,
    },
    payment: {
      lastPaymentAt: undefined,
      nextPaymentAt: undefined,
      lastAmount: undefined,
      currency: "EUR",
      pendingAmount: 49.99,
    },
  },
  {
    id: "m5",
    trainerId: DEMO_TRAINER_ID,
    email: "laura.sanchez@email.com",
    firstName: "Laura",
    lastName: "Sánchez",
    joinedAt: "2023-03-10",
    membershipStatus: "cancelled",
    membershipPlanName: "Anual",
    membershipEndsAt: "2024-03-10",
    attendance: {
      totalCheckIns: 120,
      thisMonth: 0,
      lastCheckIn: "2024-03-08T12:00:00Z",
      streakDays: 0,
    },
    payment: {
      lastPaymentAt: "2023-03-10",
      nextPaymentAt: undefined,
      lastAmount: 399,
      currency: "EUR",
      pendingAmount: 0,
    },
  },
];

/**
 * Fetch members list with filters and pagination (API-like).
 */
export async function fetchMembersList(params: {
  search?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  page?: number;
  pageSize?: number;
}): Promise<{
  items: Member[];
  total: number;
  page: number;
  pageSize: number;
}> {
  await delay(400);

  let list = MOCK_MEMBERS.map(
    ({ attendance, payment, ...member }): Member => member
  );

  const search = params.search?.toLowerCase().trim();
  if (search) {
    list = list.filter(
      (m) =>
        m.firstName.toLowerCase().includes(search) ||
        m.lastName.toLowerCase().includes(search) ||
        m.email.toLowerCase().includes(search)
    );
  }

  const status = params.status as Member["membershipStatus"] | undefined;
  if (status) {
    list = list.filter((m) => m.membershipStatus === status);
  }

  const sortBy = params.sortBy ?? "joinedAt";
  const order = params.sortOrder ?? "desc";
  list = [...list].sort((a, b) => {
    let aVal: string | undefined;
    let bVal: string | undefined;
    if (sortBy === "name") {
      aVal = `${a.lastName} ${a.firstName}`;
      bVal = `${b.lastName} ${b.firstName}`;
    } else if (sortBy === "joinedAt") {
      aVal = a.joinedAt;
      bVal = b.joinedAt;
    } else if (sortBy === "membershipEndsAt") {
      aVal = a.membershipEndsAt ?? "";
      bVal = b.membershipEndsAt ?? "";
    } else {
      return 0;
    }
    const cmp = aVal.localeCompare(bVal);
    return order === "asc" ? cmp : -cmp;
  });

  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(50, Math.max(5, params.pageSize ?? 10));
  const start = (page - 1) * pageSize;
  const items = list.slice(start, start + pageSize);

  return {
    items,
    total: list.length,
    page,
    pageSize,
  };
}

/**
 * Returns members assigned to the given trainer (for "Mis alumnos").
 * Includes auth demo member when trainerId is the demo trainer so they appear in the list.
 */
export function getMembersByTrainer(trainerId: string): Member[] {
  const fromList = MOCK_MEMBERS.filter((m) => m.trainerId === trainerId).map(
    ({ attendance, payment, ...m }) => m
  );
  if (trainerId === DEMO_TRAINER_ID) {
    const demo = MOCK_USERS.member;
    const parts = demo.name.split(" ");
    const firstName = parts[0] ?? "Member";
    const lastName = parts.slice(1).join(" ") || "Demo";
    const demoMember: Member = {
      id: demo.id,
      email: demo.email,
      firstName,
      lastName,
      joinedAt: "2024-01-01",
      membershipStatus: "active",
      trainerId: DEMO_TRAINER_ID,
    };
    if (!fromList.some((m) => m.id === demo.id)) {
      fromList.unshift(demoMember);
    }
  }
  return fromList;
}

/**
 * Fetch a single member by id (API-like).
 */
export async function fetchMemberById(id: string): Promise<MemberWithDetails | null> {
  await delay(300);
  const found = MOCK_MEMBERS.find((m) => m.id === id) ?? null;
  if (found) return found;
  if (id === MOCK_USERS.member.id) {
    const demo = MOCK_USERS.member;
    const parts = demo.name.split(" ");
    return {
      id: demo.id,
      email: demo.email,
      firstName: parts[0] ?? "Member",
      lastName: parts.slice(1).join(" ") || "Demo",
      joinedAt: "2024-01-01",
      membershipStatus: "active",
      trainerId: DEMO_TRAINER_ID,
      attendance: { totalCheckIns: 0, thisMonth: 0, streakDays: 0 },
      payment: { currency: "EUR", pendingAmount: 0 },
    };
  }
  return null;
}

/**
 * Create member (mock: append to list and return).
 */
export async function createMember(
  payload: CreateMemberPayload
): Promise<Member> {
  await delay(500);
  const id = `m${Date.now()}`;
  const joinedAt = new Date().toISOString().slice(0, 10);
  const member: Member = {
    id,
    email: payload.email,
    firstName: payload.firstName,
    lastName: payload.lastName,
    phone: payload.phone,
    dateOfBirth: payload.dateOfBirth,
    joinedAt,
    membershipStatus: "pending",
    membershipPlanName: undefined,
    membershipEndsAt: undefined,
  };
  const withDetails: MemberWithDetails = {
    ...member,
    attendance: {
      totalCheckIns: 0,
      thisMonth: 0,
      streakDays: 0,
    },
    payment: {
      currency: "EUR",
      pendingAmount: 0,
    },
  };
  MOCK_MEMBERS.push(withDetails);
  return member;
}

/**
 * Update member (mock: update in-memory and return).
 */
export async function updateMember(
  id: string,
  payload: Partial<Member>
): Promise<Member | null> {
  await delay(400);
  const index = MOCK_MEMBERS.findIndex((m) => m.id === id);
  if (index === -1) return null;
  const existing = MOCK_MEMBERS[index];
  const updated: MemberWithDetails = {
    ...existing,
    ...payload,
    id: existing.id,
    email: existing.email,
  };
  MOCK_MEMBERS[index] = updated;
  const { attendance, payment, ...member } = updated;
  return member;
}
