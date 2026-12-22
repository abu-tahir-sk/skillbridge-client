"use client";

"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { Briefcase, Play, Users, DollarSign, Clock } from "lucide-react";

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

  if (loading)
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-2 animate-pulse">
          <div className="w-24 h-8 rounded bg-muted" />
          <div className="w-64 h-6 rounded bg-muted" />
        </div>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Instructor Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>
        <Button asChild>
          <a href="/instructor/courses/create">Create Course</a>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Courses" value={stats?.totalCourses ?? 0} icon={<Briefcase />} color="bg-indigo-50 text-indigo-600" />
        <StatCard title="Published" value={stats?.publishedCourses ?? 0} icon={<Play />} color="bg-emerald-50 text-emerald-600" />
        <StatCard title="Students" value={stats?.totalStudents ?? 0} icon={<Users />} color="bg-violet-50 text-violet-600" />
        <StatCard title="Earnings" value={formatPrice(stats?.totalEarnings ?? 0)} icon={<DollarSign />} color="bg-amber-50 text-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Enrollments</CardTitle>
            </CardHeader>
            <CardContent>
              {stats?.recentEnrollments?.length ? (
                <div className="space-y-3">
                  {stats.recentEnrollments.map((e: any) => (
                    <div key={e.id} className="flex items-center justify-between p-3 rounded-lg border border-input hover:bg-accent">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          {e.student?.name?.charAt(0) || "U"}
                        </div>
                        <div>
                          <p className="font-medium">{e.student?.name}</p>
                          <p className="text-xs text-muted-foreground">{e.course?.title}</p>
                        </div>
                      </div>
                      <BadgeVar variant={e.status === "PAID" ? "secondary" : "outline"}>
                        {e.status}
                      </BadgeVar>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-6">No enrollments yet.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full text-left" asChild>
                <a href="/instructor/courses">My Courses</a>
              </Button>
              <Button className="w-full text-left" asChild>
                <a href="/instructor/earnings">View Earnings</a>
              </Button>
              <Button className="w-full text-left" asChild>
                <a href="/instructor/students">View Students</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
      </div>
    </Card>
  );
}

function BadgeVar({ variant, children }: { variant: "secondary" | "outline"; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${
        variant === "secondary"
          ? "border-transparent bg-secondary text-secondary-foreground"
          : "border-input text-foreground"
      }`}
    >
      {children}
    </span>
  );
}
