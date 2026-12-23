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
import { Play, BookOpen, CheckCircle2, CreditCard, ArrowUpRight } from "lucide-react";

export default function StudentDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/dashboard/student")
      .then((res) => setStats(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalEnrollments = stats?.totalEnrollments ?? 0;
  const completedCourses = stats?.completedCourses ?? 0;
  const inProgress = Math.max(0, totalEnrollments - completedCourses);

  const chartData = [
    { label: "Enrolled", value: totalEnrollments },
    { label: "Active", value: inProgress },
    { label: "Done", value: completedCourses },
    { label: "Paid", value: stats?.recentEnrollments?.filter((e: any) => e.status === "PAID" || e.status === "APPROVED").length ?? 0 },
    { label: "Pending", value: stats?.recentEnrollments?.filter((e: any) => e.status === "PENDING").length ?? 0 },
    { label: "Goal", value: Math.max(totalEnrollments + 2, 5) },
  ];

  return (
    <DashboardShell
      role="STUDENT"
      title={`Welcome back, ${user?.name || "Learner"}`}
      subtitle="Track your active courses, learning progress, and enrollment payments."
      action={
        <Button asChild size="sm">
          <Link href="/courses">
            Browse Catalog
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      }
    >
      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="editorial-card h-28 bg-secondary/40" />
          ))}
        </div>
      ) : (
        <>
          {/* Stat Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              title="Enrolled Courses"
              value={totalEnrollments}
              icon={<BookOpen className="h-4 w-4 text-primary" />}
            />
            <StatCard
              title="Completed"
              value={completedCourses}
              icon={<CheckCircle2 className="h-4 w-4 text-primary" />}
            />
            <StatCard
              title="Total Invested"
              value={formatPrice(stats?.totalSpent ?? 0)}
              icon={<CreditCard className="h-4 w-4 text-accent" />}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Recent Enrollments */}
            <div className="editorial-card overflow-hidden lg:col-span-7">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <h2 className="text-base font-bold text-foreground">Recent Enrollments</h2>
                <Link
                  href="/student/my-courses"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  View all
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
                        {e.course?.thumbnail ? (
                          <img
                            src={e.course.thumbnail}
                            alt={e.course.title}
                            className="h-11 w-14 shrink-0 rounded-md border border-border object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-14 shrink-0 items-center justify-center rounded-md border border-border bg-secondary">
                            <Play className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {e.course?.title}
                          </p>
                          <p className="font-mono text-[11px] text-muted-foreground">
                            {e.course?.category || "Course"}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          e.status === "PAID" || e.status === "APPROVED" || e.status === "COMPLETED"
                            ? "default"
                            : e.status === "CANCELLED"
                              ? "destructive"
                              : "outline"
                        }
                      >
                        {e.status}
                      </Badge>
                    </div>
                  ))
                ) : (
                  <div className="px-5 py-12 text-center">
                    <p className="text-sm text-muted-foreground">You have not enrolled in any courses yet.</p>
                    <Button asChild variant="outline" size="sm" className="mt-4">
                      <Link href="/courses">Explore courses</Link>
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Chart */}
            <div className="lg:col-span-5">
              <OverviewChart
                title="Learning Activity"
                subtitle="Enrollment & completion breakdown"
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
