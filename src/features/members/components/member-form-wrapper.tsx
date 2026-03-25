"use client";

import { useRouter } from "next/navigation";
import { MemberForm } from "@/features/members/components/member-form";
import { createMember, updateMember } from "@/features/members/data/mock-members";
import type { CreateMemberPayload, Member } from "@/types/member";

interface MemberFormWrapperCreateProps {
  mode: "create";
  member?: never;
}

interface MemberFormWrapperEditProps {
  mode: "edit";
  member: Member;
}

type MemberFormWrapperProps = MemberFormWrapperCreateProps | MemberFormWrapperEditProps;

export function MemberFormWrapper(props: MemberFormWrapperProps) {
  const router = useRouter();

  const handleSubmit = async (values: CreateMemberPayload) => {
    if (props.mode === "create") {
      const created = await createMember(values);
      router.push(`/dashboard/members/${created.id}`);
    } else {
      await updateMember(props.member.id, {
        firstName: values.firstName,
        lastName: values.lastName,
        phone: values.phone,
        dateOfBirth: values.dateOfBirth,
      });
      router.push(`/dashboard/members/${props.member.id}`);
    }
  };

  const initialValues: Partial<CreateMemberPayload> =
    props.mode === "edit"
      ? {
          email: props.member.email,
          firstName: props.member.firstName,
          lastName: props.member.lastName,
          phone: props.member.phone,
          dateOfBirth: props.member.dateOfBirth,
        }
      : undefined;

  return (
    <MemberForm
      mode={props.mode}
      initialValues={initialValues}
      onSubmit={handleSubmit}
      onCancel={() =>
        props.mode === "create"
          ? router.push("/dashboard/members")
          : router.push(`/dashboard/members/${props.member.id}`)
      }
    />
  );
}
