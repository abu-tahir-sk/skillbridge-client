"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import {
  Home,
  GraduationCap,
  PlayCircle,
  User,
  ShieldAlert,
  LogOut,
  Menu,
  X,
  DollarSign,
  Users,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Courses", href: "/courses", icon: GraduationCap },
];

const studentItems = [
  { name: "Dashboard", href: "/student/dashboard", icon: Home },
  { name: "My Courses", href: "/student/my-courses", icon: PlayCircle },
];

const instructorItems = [
  { name: "Dashboard", href: "/instructor/dashboard", icon: Briefcase },
  { name: "My Courses", href: "/instructor/courses", icon: PlayCircle },
];

const adminItems = [
  { name: "Dashboard", href: "/admin/dashboard", icon: ShieldAlert },
  { name: "Users", href: "/admin/users", icon: Users },
];

export function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  let roleItems: { name: string; href: string; icon: React.ElementType }[] = [];
  if (user?.role === "STUDENT") roleItems = studentItems;
  else if (user?.role === "INSTRUCTOR") roleItems = instructorItems;
  else if (user?.role === "ADMIN") roleItems = adminItems;

  return (
    <nav className="sticky top-0 z-50 border-b border-input bg-background/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
            SB
          </div>
          <span className="font-bold text-xl tracking-tight">SkillBridge</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`rounded-lg px-3 py-2 transition-colors ${
                pathname === item.href ? "bg-indigo-600 text-white" : "text-muted-foreground hover:bg-accent"
              }`}
            >
              {item.name}
            </Link>
          ))}
          {isAuthenticated && (
            <Link href="/courses" className="text-indigo-600 hover:bg-accent rounded-lg px-3 py-2">
              Browse Courses
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          {!isAuthenticated ? (
            <>
              <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-indigo-600">
                Login
              </Link>
              <Button
                asChild
                size="sm"
                className="ml-2"
              >
                <Link href="/register">Get Started</Link>
              </Button>
            </>
          ) : (
            <>
              <Button
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.preventDefault();
                  let href = "/student/dashboard";
                  if (user?.role === "INSTRUCTOR") href = "/instructor/dashboard";
                  if (user?.role === "ADMIN") href = "/admin/dashboard";
                  window.location.href = href;
                }}
              >
                Dashboard
              </Button>
              <Button size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      <div className="md:hidden border-t border-input">
        <Button
          variant="ghost"
          className="w-full justify-start px-4"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
        {open && (
          <div className="flex flex-col gap-1 p-4 bg-background border-t border-input">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-sm hover:bg-accent"
              >
                {item.name}
              </Link>
            ))}
            {isAuthenticated && roleItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-sm hover:bg-accent"
              >
                {item.name}
              </Link>
            ))}
            {isAuthenticated && (
              <div className="border-t pt-3 mt-3 flex gap-2">
                <Button variant="ghost" onClick={logout} className="flex-1 text-left">
                  Logout
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-input bg-muted/30 mt-auto py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
            SB
          </div>
          <span className="font-semibold">SkillBridge</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Learn. Teach. Grow. &copy; {new Date().getFullYear()} SkillBridge
        </p>
        <div className="flex gap-4">
          <a href="#" className="text-muted-foreground hover:text-indigo-600 transition">
            About
          </a>
          <a href="#" className="text-muted-foreground hover:text-indigo-600 transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
