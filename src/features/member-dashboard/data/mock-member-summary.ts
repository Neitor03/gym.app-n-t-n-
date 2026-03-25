/**
 * Summary views of member mock data for the dashboard cards.
 * Data is derived from mock-member-data.ts so dashboard and detail pages stay consistent.
 */

import {
  mockMemberWorkoutPlan,
  mockMemberMembershipDetail,
  mockMemberPaymentDetail,
  mockMemberProgressDetail,
  mockMemberClassesDetail,
} from "./mock-member-data";

export interface MemberWorkoutSummary {
  planName: string;
  nextSession: string;
  completedThisWeek: number;
  totalSessions: number;
}

export interface MemberMembershipSummary {
  planName: string;
  status: "active" | "expired" | "pending";
  validUntil: string;
}

export interface MemberPaymentSummary {
  lastPayment: string;
  amount: string;
  nextDue: string;
}

export interface MemberProgressSummary {
  goal: string;
  current: string;
  unit: string;
}

export interface MemberClassSummary {
  nextClass: string;
  time: string;
  name: string;
}

export const mockMemberWorkout: MemberWorkoutSummary = {
  planName: mockMemberWorkoutPlan.planName,
  nextSession: mockMemberWorkoutPlan.nextSession,
  completedThisWeek: mockMemberWorkoutPlan.completedThisWeek,
  totalSessions: mockMemberWorkoutPlan.totalSessions,
};

export const mockMemberMembership: MemberMembershipSummary = {
  planName: mockMemberMembershipDetail.planName,
  status: mockMemberMembershipDetail.status,
  validUntil: mockMemberMembershipDetail.validUntil,
};

export const mockMemberPayment: MemberPaymentSummary = {
  lastPayment: mockMemberPaymentDetail.lastPayment,
  amount: mockMemberPaymentDetail.amount,
  nextDue: mockMemberPaymentDetail.nextDue,
};

export const mockMemberProgress: MemberProgressSummary = {
  goal: mockMemberProgressDetail.goal,
  current: mockMemberProgressDetail.current,
  unit: mockMemberProgressDetail.unit,
};

export const mockMemberNextClass: MemberClassSummary = {
  nextClass: mockMemberClassesDetail.nextClass,
  time: mockMemberClassesDetail.time,
  name: mockMemberClassesDetail.room,
};
