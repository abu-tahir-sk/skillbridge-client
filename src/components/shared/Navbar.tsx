"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import {
  Home,
  GraduationCap,
  PlayCircle,
  Menu,
  X,
  DollarSign,
  Users,
  LayoutDashboard,
  LogOut,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type NavItem = { name: string; href: string; icon: React.ElementType };

const publicItems: NavItem[] = [
  { name: "Home", href: "/", icon: Home },
  { name: "Courses", href: "/courses", icon: GraduationCap },
];

const studentItems: NavItem[] = [
  { name: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
  { name: "My Courses", href: "/student/my-courses", icon: PlayCircle },
  { name: "Payments", href: "/student/payments", icon: DollarSign },
];

const instructorItems: NavItem[] = [
  { name: "Dashboard", href: "/instructor/dashboard", icon: LayoutDashboard },
  { name: "My Courses", href: "/instructor/courses", icon: PlayCircle },
  { name: "Earnings", href: "/instructor/earnings", icon: DollarSign },
];

const adminItems: NavItem[] = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Courses", href: "/admin/courses", icon: GraduationCap },
  { name: "Payments", href: "/admin/payments", icon: DollarSign },
];

export function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const roleItems = React.useMemo<NavItem[]>(() => {
    if (user?.role === "STUDENT") return studentItems;
    if (user?.role === "INSTRUCTOR") return instructorItems;
    if (user?.role === "ADMIN") return adminItems;
    return [];
  }, [user?.role]);

  const dashboardHref =
    user?.role === "INSTRUCTOR"
      ? "/instructor/dashboard"
      : user?.role === "ADMIN"
        ? "/admin/dashboard"
        : "/student/dashboard";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (href: string) =>
    `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive(href)
        ? "bg-primary/10 text-primary"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="gradient-primary flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-glow transition-transform group-hover:scale-105">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            Skill<span className="gradient-text">Bridge</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {publicItems.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass(item.href)}>
              {item.name}
            </Link>
          ))}
          {isAuthenticated &&
            roleItems.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass(item.href)}>
                {item.name}
              </Link>
            ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {!isAuthenticated ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild size="sm" className="gradient-primary shadow-glow hover:opacity-90">
                <Link href="/register">
                  <Sparkles className="mr-1.5 h-4 w-4" />
                  Get Started
                </Link>
              </Button>
            </>
          ) : (
            <>
              <div className="mr-1 flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 shadow-sm">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
                <div className="leading-tight">
                  <p className="max-w-[120px] truncate text-xs font-semibold">{user?.name}</p>
                  <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    {user?.role?.toLowerCase()}
                  </p>
                </div>
              </div>
              <Button asChild size="sm" variant="outline">
                <Link href={dashboardHref}>Dashboard</Link>
              </Button>
              <Button size="icon" variant="ghost" onClick={logout} aria-label="Logout" title="Logout">
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition hover:bg-muted md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background/95 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {publicItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive(item.href) ? "bg-primary/10 text-primary" : "hover:bg-muted"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            ))}
            {isAuthenticated &&
              roleItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive(item.href) ? "bg-primary/10 text-primary" : "hover:bg-muted"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              ))}
          </div>

          <div className="mt-3 border-t border-border pt-3">
            {!isAuthenticated ? (
              <div className="flex gap-2">
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild className="gradient-primary flex-1">
                  <Link href="/register">Get Started</Link>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="outline" className="flex-1" onClick={() => router.push(dashboardHref)}>
                  <Link href={dashboardHref}>Dashboard</Link>
                </Button>
                <Button variant="ghost" onClick={logout} className="flex-1">
                  <LogOut className="mr-1.5 h-4 w-4" />
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
