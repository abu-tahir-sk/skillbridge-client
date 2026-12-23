"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/services/api";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { OverviewChart } from "@/components/dashboard/OverviewChart";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { Users, BookOpen, DollarSign, ShieldAlert, ArrowUpRight } from "lucide-react";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/dashboard/admin")
      .then((res) => setStats(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const chartData = [
    { label: "Users", value: stats?.totalUsers ?? 0 },
    { label: "Students", value: stats?.totalStudents ?? 0 },
    { label: "Instruct.", value: stats?.totalInstructors ?? 0 },
    { label: "Courses", value: stats?.totalCourses ?? 0 },
    { label: "Enrolled", value: stats?.totalEnrollments ?? 0 },
    { label: "Payments", value: stats?.totalPayments ?? 0 },
  ];

  return (
    <DashboardShell
      role="ADMIN"
      title="Platform Administration"
      subtitle="Monitor users, course inventory, enrollments, and verified revenue."
      action={
        <Button asChild size="sm">
          <Link href="/admin/users">
            Manage Users
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      }
    >
      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="editorial-card h-28 bg-secondary/40" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Total Users" value={stats?.totalUsers ?? 0} icon={<Users className="h-4 w-4 text-primary" />} />
            <StatCard title="Students" value={stats?.totalStudents ?? 0} icon={<Users className="h-4 w-4 text-accent" />} />
            <StatCard title="Instructors" value={stats?.totalInstructors ?? 0} icon={<BookOpen className="h-4 w-4 text-primary" />} />
            <StatCard title="Total Revenue" value={formatPrice(stats?.totalRevenue ?? 0)} icon={<DollarSign className="h-4 w-4 text-primary" />} />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="editorial-card p-6 lg:col-span-5">
              <h2 className="text-base font-bold text-foreground">Platform Breakdown</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Live counts from PostgreSQL database
              </p>

              <div className="mt-5 divide-y divide-border">
                <OverviewRow label="Published & Draft Courses" value={stats?.totalCourses ?? 0} />
                <OverviewRow label="Total Enrollments" value={stats?.totalEnrollments ?? 0} />
                <OverviewRow label="Payment Transactions" value={stats?.totalPayments ?? 0} />
                <OverviewRow
                  label="Blocked Accounts"
                  value={stats?.blockedUsers ?? 0}
                  highlight={Boolean(stats?.blockedUsers)}
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link href="/admin/courses">Review Courses</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link href="/admin/payments">Payment Ledger</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <OverviewChart
                title="Platform Scale"
                subtitle="Users, courses, and transaction counts"
                data={chartData}
              />
            </div>
          </div>
        </>
      )}
    </DashboardShell>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
}) {
  return (
    <div className="editorial-card p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {title}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
          {icon}
        </span>
      </div>
      <p className="mt-3 font-mono text-2xl font-bold tabular-nums text-foreground">{value}</p>
    </div>
  );
}

function OverviewRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: number | string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-3 text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">
        {highlight && <ShieldAlert className="h-3.5 w-3.5 text-destructive" />}
        {label}
      </span>
      <span className="font-mono font-semibold tabular-nums text-foreground">{value}</span>
    </div>
  );
}
