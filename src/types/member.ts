/**
 * Membership status for display and filtering.
 */
export type MembershipStatus = "active" | "expired" | "pending" | "cancelled";

/**
 * Member entity as returned by API / used in UI.
 * trainerId links the member to their assigned trainer (for trainer-facing lists).
 */
export interface Member {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  dateOfBirth?: string;
  joinedAt: string;
  membershipStatus: MembershipStatus;
  membershipPlanName?: string;
  membershipEndsAt?: string;
  avatarUrl?: string;
  /** Id of the trainer assigned to this member. Used to show "Mis alumnos" per trainer. */
  trainerId?: string;
}

/**
 * DTO for creating a member (form / API payload).
 */
export interface CreateMemberPayload {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  dateOfBirth?: string;
  membershipPlanId?: string;
}

/**
 * DTO for updating a member (partial).
 */
export type UpdateMemberPayload = Partial<
  Omit<CreateMemberPayload, "email"> & { membershipStatus?: MembershipStatus }
>;

/**
 * Attendance summary for a member (profile section).
 */
export interface AttendanceSummary {
  totalCheckIns: number;
  thisMonth: number;
  lastCheckIn?: string;
  streakDays: number;
}

/**
 * Payment summary for a member (profile section).
 */
export interface PaymentSummary {
  lastPaymentAt?: string;
  nextPaymentAt?: string;
  lastAmount?: number;
  currency: string;
  pendingAmount: number;
}

/**
 * Member with optional expanded data (profile page).
 */
export interface MemberWithDetails extends Member {
  attendance?: AttendanceSummary;
  payment?: PaymentSummary;
}

/**
 * Filters for the members list (query params / form state).
 */
export interface MemberListFilters {
  search?: string;
  status?: MembershipStatus;
  sortBy?: "name" | "joinedAt" | "membershipEndsAt";
  sortOrder?: "asc" | "desc";
}

/**
 * API-like list response for members.
 */
export interface MemberListResponse {
  items: Member[];
  total: number;
  page: number;
  pageSize: number;
}
