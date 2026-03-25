import { redirect } from "next/navigation";
import { getMockSession } from "@/lib/auth-server";
import { getRedirectAfterAuth } from "@/lib/auth-redirect";
import { RegisterForm } from "@/features/auth/components/register-form";
import Link from "next/link";

export default function RegisterPage() {
  const session = getMockSession();
  if (session?.user) {
    redirect(getRedirectAfterAuth(session.user.role));
  }

  return (
    <div className="w-full space-y-6">
      <RegisterForm />
      <p className="text-center text-sm text-muted-foreground">
        <Link href="/" className="font-medium text-primary underline-offset-4 hover:underline">
          ← Volver al inicio
        </Link>
      </p>
    </div>
  );
}
