# Estructura del frontend – Gym SaaS

## Estructura de carpetas propuesta

```
gym.app/
├── src/
│   ├── app/
│   │   ├── (auth)/                    # Grupo de rutas públicas
│   │   │   ├── layout.tsx             # Layout limpio para login/register
│   │   │   ├── loading.tsx
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── (dashboard)/               # Grupo de rutas protegidas
│   │   │   ├── layout.tsx             # Redirige si no hay sesión, envuelve con DashboardShell
│   │   │   ├── loading.tsx
│   │   │   └── dashboard/
│   │   │       ├── page.tsx           # Home role-aware
│   │   │       ├── loading.tsx
│   │   │       ├── members/page.tsx
│   │   │       ├── workouts/page.tsx
│   │   │       ├── attendance/page.tsx
│   │   │       ├── memberships/page.tsx
│   │   │       ├── payments/page.tsx
│   │   │       ├── progress/page.tsx
│   │   │       ├── classes/page.tsx
│   │   │       ├── messages/page.tsx
│   │   │       └── profile/page.tsx
│   │   ├── layout.tsx                 # Root layout
│   │   ├── page.tsx                   # Redirige a /dashboard o /login
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                        # Primitivas estilo shadcn
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   └── icon.tsx
│   │   └── shared/
│   │       ├── app-sidebar.tsx
│   │       ├── app-header.tsx
│   │       ├── dashboard-shell.tsx    # Layout dashboard + sidebar móvil
│   │       ├── dashboard-page-header.tsx
│   │       ├── stat-card.tsx
│   │       ├── empty-state.tsx
│   │       └── role-badge.tsx
│   ├── config/
│   │   ├── navigation.ts              # Nav por rol (admin, secretary, trainer, member)
│   │   └── dashboard-cards.ts         # Tarjetas del home por rol
│   ├── lib/
│   │   ├── utils.ts                   # cn()
│   │   └── auth.ts                    # getMockSession(), getMockSessionForRole()
│   └── types/
│       ├── user.ts                    # UserRole, User, Session
│       ├── navigation.ts              # NavItem, NavConfig
│       └── dashboard.ts               # DashboardCard
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── postcss.config.js
```

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Redirige a `/dashboard` (si hay sesión) o `/login` |
| `/login` | Inicio de sesión (placeholder) |
| `/register` | Registro (placeholder) |
| `/dashboard` | Inicio del dashboard (contenido según rol) |
| `/dashboard/members` | Miembros |
| `/dashboard/workouts` | Entrenamientos |
| `/dashboard/attendance` | Asistencia |
| `/dashboard/memberships` | Membresías |
| `/dashboard/payments` | Pagos |
| `/dashboard/progress` | Progreso |
| `/dashboard/classes` | Clases |
| `/dashboard/messages` | Mensajes |
| `/dashboard/profile` | Perfil |

## Cambiar rol mock

En `src/lib/auth.ts` está la constante:

```ts
const CURRENT_MOCK_ROLE: UserRole = "admin";
```

Cambia `"admin"` por `"secretary"`, `"trainer"` o `"member"` para ver la navegación y el home según ese rol.

## Navegación por rol

- **admin**: todas las secciones.
- **secretary**: Inicio, Miembros, Asistencia, Membresías, Pagos, Mensajes, Perfil.
- **trainer**: Inicio, Miembros asignados, Entrenamientos, Progreso, Clases, Perfil.
- **member**: Inicio, Mi plan, Progreso, Pagos, Membresía, Clases, Perfil.

## Próximos pasos

- Sustituir `getMockSession()` por autenticación real (NextAuth, Clerk, etc.).
- Conectar páginas con API/backend.
- Añadir CRUD y lógica de negocio por feature.
