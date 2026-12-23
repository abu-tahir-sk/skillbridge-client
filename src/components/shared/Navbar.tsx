"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/components/shared/ThemeProvider";
import {
  Home,
  BookOpen,
  PlayCircle,
  Menu,
  X,
  CreditCard,
  Users,
  LayoutDashboard,
  LogOut,
  Sun,
  Moon,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type NavItem = { name: string; href: string; icon: React.ElementType };

const publicItems: NavItem[] = [
  { name: "Home", href: "/", icon: Home },
  { name: "Courses", href: "/courses", icon: BookOpen },
];

const studentItems: NavItem[] = [
  { name: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
  { name: "My Learning", href: "/student/my-courses", icon: PlayCircle },
  { name: "Payments", href: "/student/payments", icon: CreditCard },
];

const instructorItems: NavItem[] = [
  { name: "Dashboard", href: "/instructor/dashboard", icon: LayoutDashboard },
  { name: "My Courses", href: "/instructor/courses", icon: BookOpen },
  { name: "Earnings", href: "/instructor/earnings", icon: CreditCard },
];

const adminItems: NavItem[] = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Courses", href: "/admin/courses", icon: BookOpen },
  { name: "Payments", href: "/admin/payments", icon: CreditCard },
];

export function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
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
    `relative px-3 py-1.5 text-sm font-medium transition-colors rounded-md ${
      isActive(href)
        ? "bg-secondary text-foreground font-semibold"
        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-serif text-lg italic transition-transform group-hover:scale-105">
              S
            </span>
            <span className="text-lg font-bold tracking-tight text-foreground">
              SkillBridge
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {publicItems.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass(item.href)}>
                {item.name}
              </Link>
            ))}
            {isAuthenticated && roleItems.length > 0 && (
              <>
                <span className="mx-2 h-4 w-px bg-border" />
                {roleItems.map((item) => (
                  <Link key={item.href} href={item.href} className={linkClass(item.href)}>
                    {item.name}
                  </Link>
                ))}
              </>
            )}
          </div>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Toggle color theme"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {!isAuthenticated ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">
                  Start learning
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </>
          ) : (
            <>
              <Link
                href={dashboardHref}
                className="flex items-center gap-2.5 rounded-lg border border-border bg-card py-1 pl-1.5 pr-3 transition-colors hover:border-primary/40"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-xs font-bold text-primary">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
                <div className="leading-none">
                  <p className="max-w-[110px] truncate text-xs font-semibold text-foreground">
                    {user?.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {user?.role}
                  </p>
                </div>
              </Link>
              <Button
                size="icon"
                variant="ghost"
                onClick={async () => {
                  await logout();
                  router.push("/");
                }}
                aria-label="Logout"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground"
            aria-label="Toggle color theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {publicItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-secondary text-foreground font-semibold"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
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
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive(item.href)
                      ? "bg-secondary text-foreground font-semibold"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              ))}
          </div>

          <div className="mt-4 border-t border-border pt-4">
            {!isAuthenticated ? (
              <div className="flex gap-2">
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/login">Sign in</Link>
                </Button>
                <Button asChild className="flex-1">
                  <Link href="/register">Start learning</Link>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="outline" className="flex-1">
                  <Link href={dashboardHref}>Dashboard</Link>
                </Button>
                <Button
                  variant="ghost"
                  onClick={async () => {
                    await logout();
                    router.push("/");
                  }}
                  className="flex-1"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
