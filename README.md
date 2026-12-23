# SkillBridge Client

Frontend for **SkillBridge** — a curated online learning marketplace connecting students with expert instructors.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **TanStack Query**, **React Hook Form**, and **Zod**.

---

## 🎯 Problem Statement

Beginners and career-switchers often struggle with scattered tutorials and unverified course platforms, while independent instructors lack a unified workspace to publish structured curricula, manage enrollments, and track verified payments. **SkillBridge** solves this by providing a role-separated learning marketplace with server-verified Stripe checkout, dedicated learning rooms, and an administrative governance panel.

---

## 👥 Roles & Capabilities

- **Student (`STUDENT`)**: Browse/search/filter courses, enroll & pay via Stripe Checkout, access unlocked video/note lessons in the Learning Room, and track payment history.
- **Instructor (`INSTRUCTOR`)**: Create, edit, publish, and delete courses, manage course lessons (CRUD), update student enrollment statuses (`PENDING`, `PAID`, `APPROVED`, `COMPLETED`, `CANCELLED`), and monitor earnings.
- **Admin (`ADMIN`)**: View platform-wide analytics, manage all users (change roles, block/unblock, delete), inspect all courses, and audit all platform payments.

---

## 📁 Repository Structure

```
skillbridge-client/
├── public/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (providers, navbar, footer)
│   │   ├── page.tsx                # Homepage
│   │   ├── globals.css             # Design tokens (Indigo/Violet)
│   │   ├── middleware.ts           # Client route protection
│   │   ├── (public)/
│   │   │   ├── courses/            # Course list + [id] details
│   │   │   └── (auth)/             # login, register
│   │   ├── student/                # dashboard, my-courses, payments
│   │   ├── instructor/             # dashboard, courses, earnings
│   │   └── admin/                  # dashboard, users
│   ├── components/
│   │   ├── shared/                 # Navbar, Footer
│   │   ├── courses/                # CourseCard
│   │   ├── dashboard/              # (inline stat cards)
│   │   └── ui/                     # shadcn primitives (button, input, card, badge, label, sonner)
│   ├── hooks/
│   │   └── useAuth.ts              # Auth state + login/register/logout
│   ├── lib/                        # utils (cn), format (price/date)
│   ├── services/
│   │   └── api.ts                  # Axios instance (cookies, auth interceptor)
│   └── types/
│       └── index.ts                # TS types (User, Course, Enrollment, Payment, ...)
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Backend running (skillbridge-server) on `http://localhost:5000`

### Installation

```bash
# Clone the repo
git clone <your-client-repo-url>
cd skillbridge-client

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Set NEXT_PUBLIC_API_URL to your live backend

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

### Environment Variables (`.env`)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🧭 Routes

| Path | Role | Description |
|------|------|-------------|
| `/` | Public | Homepage |
| `/courses` | Public | Browse all courses (search/filter/paginate) |
| `/courses/[id]` | Public | Course details + enroll |
| `/login` | Public | Login |
| `/register` | Public | Register |
| `/student/dashboard` | Student | My stats & recent courses |
| `/student/my-courses` | Student | Enrolled courses |
| `/student/payments` | Student | Payment history |
| `/instructor/dashboard` | Instructor | My stats & recent enrollments |
| `/instructor/courses` | Instructor | My courses (create/edit/delete) |
| `/instructor/courses/create` | Instructor | Create new course |
| `/instructor/courses/[id]/edit` | Instructor | Edit course & manage lessons |
| `/instructor/earnings` | Instructor | Revenue & enrollment status workflow |
| `/admin/dashboard` | Admin | Platform stats |
| `/admin/users` | Admin | User management (role/block/delete) |

---

## 🔐 Authentication

- The backend issues a JWT on login and stores it in a secure **HttpOnly cookie**.
- The frontend Axios instance sends cookies automatically (`withCredentials: true`) and attaches the token from the readable cookie copy for `Authorization` headers.
- `src/middleware.ts` protects client-side routes; unauthenticated users are redirected to `/login` with a `callbackUrl`.
- After login, users are redirected back to their intended page, then to their role-based dashboard.

**Where the token is stored:** HttpOnly cookie (`token`).  
**Why:** Inaccessible to JavaScript → protected from XSS; auto-sent by the browser → no manual token management needed; `SameSite=Lax` + `Secure` in production adds CSRF protection.

---

## 🎨 Design System

- **Theme**: **Editorial Atelier** with Light Mode (*Warm Alabaster `#FAF8F5` & Deep Forest Pine `#185735` + Terracotta `#CF5C17`*) and Dark Mode (*Obsidian Studio `#131614` & Sage Emerald*), switchable in the header.
- **Typography**: `Instrument Serif` (display headings), `Plus Jakarta Sans` (UI & body), and `JetBrains Mono` (`tabular-nums` for prices, stats, and dates).
- **Layout**: Responsive mobile-first grid with a dedicated `DashboardShell` sidebar and custom SVG `OverviewChart` for all role workspaces.

---

## 💳 Payment Flow

1. Student clicks **Enroll Now** on a course page.
2. Frontend calls `POST /api/payments/create` → backend creates Stripe Checkout session.
3. Student is redirected to Stripe (test mode) to complete payment.
4. On success, Stripe webhook confirms payment server-side and updates `Enrollment` to `PAID`.
5. Student sees the course under **My Courses**.

Frontend never trusts a redirect alone — payment status is verified via `/api/payments/verify` and the Stripe webhook.

---

## 👤 Test Login Details

Register test accounts via the UI, or use the backend seed:

| Role | Email | Password |
|------|-------|----------|
| Student | student@skillbridge.com | password123 |
| Instructor | instructor@skillbridge.com | password123 |
| Admin | admin@skillbridge.com | password123 |

---

## 🌍 Deployment

Frontend deployed on **Vercel**. Set `NEXT_PUBLIC_API_URL` to your live backend URL.

Live client link: `https://skillbridge-client.vercel.app` (example)

---

## 📖 Design Decision

**Next.js App Router + Route Groups:** I used route groups `(public)`, `(auth)`, `student`, `instructor`, `admin` to keep role-based layouts separate while sharing the root layout. This makes it easy to apply different middleware and auth checks per role without duplicating layout code.
