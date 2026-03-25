import { getMockSession } from "@/lib/auth-server";
import { redirect } from "next/navigation";
import { getRedirectAfterAuth } from "@/lib/auth-redirect";
import { LandingView } from "@/components/landing/landing-view";

/**
 * Root route `/`:
 * - Authenticated → redirect by role (trainer → /trainer, others → /dashboard)
 * - Not authenticated → show public landing (brand, hero, benefits, CTAs)
 */
export default function HomePage() {
  const session = getMockSession();
  if (session?.user) {
    redirect(getRedirectAfterAuth(session.user.role));
  }
  return <LandingView />;
}
