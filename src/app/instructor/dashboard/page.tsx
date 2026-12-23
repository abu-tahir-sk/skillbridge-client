"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { OverviewChart } from "@/components/dashboard/OverviewChart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/format";
import { BookOpen, Play, Users, DollarSign, PlusCircle } from "lucide-react";

export default function InstructorDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/dashboard/instructor")
      .then((res) => setStats(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalCourses = stats?.totalCourses ?? 0;
  const publishedCourses = stats?.publishedCourses ?? 0;
  const totalStudents = stats?.totalStudents ?? 0;
  const totalEarnings = Number(stats?.totalEarnings ?? 0);

  const chartData = [
    { label: "Courses", value: totalCourses },
    { label: "Live", value: publishedCourses },
    { label: "Drafts", value: Math.max(0, totalCourses - publishedCourses) },
    { label: "Students", value: totalStudents },
    { label: "Paid", value: stats?.recentEnrollments?.filter((e: any) => e.status === "PAID").length ?? 0 },
    { label: "Pending", value: stats?.recentEnrollments?.filter((e: any) => e.status === "PENDING").length ?? 0 },
  ];

  return (
    <DashboardShell
      role="INSTRUCTOR"
      title={`Studio — ${user?.name || "Instructor"}`}
      subtitle="Manage your published courses, student enrollments, and revenue."
      action={
        <Button asChild size="sm">
          <Link href="/instructor/courses/create">
            <PlusCircle className="h-3.5 w-3.5" />
            Create Course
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
            <StatCard title="Total Courses" value={totalCourses} icon={<BookOpen className="h-4 w-4 text-primary" />} />
            <StatCard title="Published" value={publishedCourses} icon={<Play className="h-4 w-4 text-primary" />} />
            <StatCard title="Students" value={totalStudents} icon={<Users className="h-4 w-4 text-accent" />} />
            <StatCard title="Total Earnings" value={formatPrice(totalEarnings)} icon={<DollarSign className="h-4 w-4 text-primary" />} />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="editorial-card overflow-hidden lg:col-span-7">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <h2 className="text-base font-bold">Recent Student Enrollments</h2>
                <Link
                  href="/instructor/earnings"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  View earnings
                </Link>
              </div>
              <div className="divide-y divide-border">
                {stats?.recentEnrollments?.length ? (
                  stats.recentEnrollments.map((e: any) => (
                    <div
                      key={e.id}
                      className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-secondary/30"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                          {e.student?.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {e.student?.name || "Student"}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {e.course?.title}
                          </p>
                        </div>
                      </div>
                      <Badge variant={e.status === "PAID" || e.status === "APPROVED" ? "default" : "outline"}>
                        {e.status}
                      </Badge>
                    </div>
                  ))
                ) : (
                  <div className="px-5 py-12 text-center text-sm text-muted-foreground">
                    No student enrollments yet.
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <OverviewChart
                title="Studio Snapshot"
                subtitle="Courses and enrollment distribution"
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
