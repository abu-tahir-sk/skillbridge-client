"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const columns = [
  {
    title: "Catalog",
    links: [
      { label: "All Courses", href: "/courses" },
      { label: "Web Development", href: "/courses?category=Web%20Development" },
      { label: "Data Science", href: "/courses?category=Data%20Science" },
      { label: "UI/UX Design", href: "/courses?category=Design" },
    ],
  },
  {
    title: "Workspaces",
    links: [
      { label: "Student Dashboard", href: "/student/dashboard" },
      { label: "Instructor Studio", href: "/instructor/dashboard" },
      { label: "Teach on SkillBridge", href: "/register?role=INSTRUCTOR" },
      { label: "Sign in", href: "/login" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-serif text-lg italic">
              S
            </span>
            <span className="text-lg font-bold tracking-tight">SkillBridge</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A curated online academy where practitioners teach practical, project-driven
            courses in software engineering, design, and analytics.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span>Stripe Sandbox · PostgreSQL · JWT Auth</span>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {col.title}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-foreground/80 transition-colors hover:text-primary"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} SkillBridge Academy. All rights reserved.</p>
          <p className="font-mono">Next.js · Express · Prisma · Stripe</p>
        </div>
      </div>
    </footer>
  );
}
