import { redirect } from "next/navigation";
import { getMockSession } from "@/lib/auth-server";
import { getRedirectAfterAuth } from "@/lib/auth-redirect";
import { LoginForm } from "@/features/auth/components/login-form";
import Link from "next/link";

export default function LoginPage() {
  const session = getMockSession();
  if (session?.user) {
    redirect(getRedirectAfterAuth(session.user.role));
  }

  return (
    <div className="w-full space-y-6">
      <LoginForm />
      <p className="text-center text-sm text-muted-foreground">
        <Link href="/" className="font-medium text-primary underline-offset-4 hover:underline">
          ← Volver al inicio
        </Link>
      </p>
    </div>
  );
}
