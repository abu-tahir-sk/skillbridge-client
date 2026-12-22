"use client";

import Link from "next/link";
import { GraduationCap, Github, Twitter, Linkedin, Mail } from "lucide-react";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "All Courses", href: "/courses" },
      { label: "Web Development", href: "/courses?category=Web%20Development" },
      { label: "Data Science", href: "/courses?category=Data%20Science" },
      { label: "Design", href: "/courses?category=Design" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Become an Instructor", href: "/register?role=INSTRUCTOR" },
      { label: "Student Dashboard", href: "/student/dashboard" },
      { label: "Instructor Dashboard", href: "/instructor/dashboard" },
      { label: "Login", href: "/login" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card/60 backdrop-blur">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="gradient-primary flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-glow">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Skill<span className="gradient-text">Bridge</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            The modern learning marketplace where students master new skills and
            instructors turn their expertise into income.
          </p>
          <div className="mt-5 flex items-center gap-3">
            {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold">{col.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} SkillBridge. Learn. Teach. Grow.</p>
          <p>Built with Next.js, Express, Prisma &amp; Stripe.</p>
        </div>
      </div>
    </footer>
  );
}
