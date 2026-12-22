"use client";

"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { Play, Star, Users, Clock, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";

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
          <h1 className="text-2xl font-bold">Student Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>
        <Button asChild>
          <a href="/student/profile">View Profile</a>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Enrollments"
          value={stats?.totalEnrollments ?? 0}
          icon={<Users />}
          color="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          title="Completed Courses"
          value={stats?.completedCourses ?? 0}
          icon={<Star className="fill-yellow-400" />}
          color="bg-yellow-50 text-yellow-600"
        />
        <StatCard
          title="Total Spent"
          value={formatPrice(stats?.totalSpent ?? 0)}
          icon={<CreditCard />}
          color="bg-emerald-50 text-emerald-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent enrollments */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>My Courses</CardTitle>
            </CardHeader>
            <CardContent>
              {stats?.recentEnrollments?.length ? (
                <div className="space-y-3">
                  {stats.recentEnrollments.map((e: any) => (
                    <div key={e.id} className="flex items-center justify-between p-3 rounded-lg border border-input hover:bg-accent">
                      <div className="flex items-center gap-3">
                        {e.course?.thumbnail ? (
                          <img src={e.course.thumbnail} className="w-12 h-12 rounded object-cover" />
                        ) : (
                          <div className="w-12 h-12 rounded bg-muted flex items-center justify-center">
                            <Play className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}
                        <div>
                          <p className="font-medium">{e.course?.title}</p>
                          <p className="text-xs text-muted-foreground">
                            Status: {e.status}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          e.status === "PAID" || e.status === "APPROVED"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {e.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-6">
                  No enrollments yet. Browse courses to get started.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick actions */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                className="w-full text-left"
                asChild
                variant={user?.role === "STUDENT" ? "default" : "outline"}
              >
                <a href="/courses">Browse Courses</a>
              </Button>
              <Button
                className="w-full text-left"
                asChild
                variant={user?.role === "STUDENT" ? "default" : "outline"}
              >
                <a href="/student/payments">Payment History</a>
              </Button>
              <Button
                className="w-full text-left"
                asChild
                variant="outline"
              >
                <a href="/student/wishlist">Wishlist</a>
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
