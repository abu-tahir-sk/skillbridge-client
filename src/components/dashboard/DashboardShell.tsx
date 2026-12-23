"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  PlayCircle,
  CreditCard,
  BookOpen,
  PlusCircle,
  Users,
  DollarSign,
  ArrowLeft,
} from "lucide-react";

type Role = "STUDENT" | "INSTRUCTOR" | "ADMIN";

const MENU_BY_ROLE: Record<Role, { label: string; href: string; icon: React.ElementType }[]> = {
  STUDENT: [
    { label: "Overview", href: "/student/dashboard", icon: LayoutDashboard },
    { label: "My Courses", href: "/student/my-courses", icon: PlayCircle },
    { label: "Payment History", href: "/student/payments", icon: CreditCard },
  ],
  INSTRUCTOR: [
    { label: "Overview", href: "/instructor/dashboard", icon: LayoutDashboard },
    { label: "My Courses", href: "/instructor/courses", icon: BookOpen },
    { label: "Create Course", href: "/instructor/courses/create", icon: PlusCircle },
    { label: "Earnings", href: "/instructor/earnings", icon: DollarSign },
  ],
  ADMIN: [
    { label: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Courses", href: "/admin/courses", icon: BookOpen },
    { label: "Payments", href: "/admin/payments", icon: CreditCard },
  ],
};

export function DashboardShell({
  role,
  title,
  subtitle,
  action,
  children,
}: {
  role: Role;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user } = useAuth();
  const items = MENU_BY_ROLE[role];

  const isActive = (href: string) =>
    pathname === href || (href !== `/${role.toLowerCase()}/dashboard` && pathname.startsWith(`${href}/`));

  return (
    <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12">
      {/* Sidebar */}
      <aside className="lg:col-span-3">
        <div className="editorial-card sticky top-24 p-4">
          <div className="flex items-center justify-between border-b border-border pb-3.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-foreground">{user?.name || "Workspace"}</p>
              <p className="truncate font-mono text-[11px] text-muted-foreground">
                {user?.email || "Signed in"}
              </p>
            </div>
            <Badge variant="secondary" className="shrink-0 uppercase">
              {role}
            </Badge>
          </div>

          <nav className="mt-3 flex flex-row gap-1 overflow-x-auto pb-1 lg:flex-col lg:pb-0">
            {items.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 hidden border-t border-border pt-3 lg:block">
            <Link
              href="/courses"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Browse Course Catalog
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="space-y-6 lg:col-span-9">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {role} Workspace
            </p>
            <h1 className="mt-1 font-serif text-3xl tracking-tight text-foreground">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>

        {children}
      </div>
    </div>
  );
}
