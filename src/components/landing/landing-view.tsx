import Link from "next/link";
import { Button } from "@/components/ui/button";

/**
 * Public landing view: brand, hero, platform explanation,
 * benefits for staff and members, and auth CTAs.
 * Rendered at `/` only when the user is not authenticated.
 */
export function LandingView() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <span className="text-xl font-bold text-foreground">Gym SaaS</span>
          <nav className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">Iniciar sesión</Button>
            </Link>
            <Link href="/register">
              <Button>Crear cuenta</Button>
            </Link>
          </nav>
        </div>
      </header>

      <section className="px-4 py-16 md:py-24" aria-label="Presentación">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Gestiona tu gimnasio en un solo lugar
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            La plataforma que conecta a tu equipo y a tus miembros. Control de asistencia,
            planes de entrenamiento, pagos y progreso desde una única app.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register">
              <Button size="lg" className="w-full min-w-[200px] sm:w-auto">
                Crear cuenta
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="w-full min-w-[200px] sm:w-auto">
                Iniciar sesión
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30 px-4 py-16" aria-label="Beneficios">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-semibold text-foreground md:text-3xl">
            Para tu negocio y tus miembros
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-foreground">
                Para el equipo del gimnasio
              </h3>
              <ul className="mt-4 list-inside list-disc space-y-2 text-muted-foreground">
                <li>Gestión de miembros y membresías</li>
                <li>Control de asistencia y pagos</li>
                <li>Planes de entrenamiento y clases</li>
                <li>Panel por roles: admin, recepción, entrenadores</li>
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-foreground">
                Para los miembros
              </h3>
              <ul className="mt-4 list-inside list-disc space-y-2 text-muted-foreground">
                <li>Tu plan de entrenamiento y progreso</li>
                <li>Resumen de pagos y membresía</li>
                <li>Clases y horarios</li>
                <li>Perfil y datos en un solo sitio</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border px-4 py-16" aria-label="Llamada a la acción">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold text-foreground">
            Empieza hoy
          </h2>
          <p className="mt-2 text-muted-foreground">
            Crea tu cuenta o inicia sesión para acceder al panel.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register">
              <Button size="lg">Crear cuenta</Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">Iniciar sesión</Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        Gym SaaS — Demo con autenticación mock
      </footer>
    </div>
  );
}
