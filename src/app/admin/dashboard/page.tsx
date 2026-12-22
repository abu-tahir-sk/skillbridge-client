"use client";

"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { ShieldAlert, Users, GraduationCap, DollarSign, Clock } from "lucide-react";

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/dashboard/admin")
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
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>
        <Button asChild>
          <a href="/admin/users">Manage Users</a>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Users" value={stats?.totalUsers ?? 0} icon={<Users />} color="bg-indigo-50 text-indigo-600" />
        <StatCard title="Students" value={stats?.totalStudents ?? 0} icon={<GraduationCap />} color="bg-violet-50 text-violet-600" />
        <StatCard title="Instructors" value={stats?.totalInstructors ?? 0} icon={<GraduationCap />} color="bg-emerald-50 text-emerald-600" />
        <StatCard title="Revenue" value={formatPrice(stats?.totalRevenue ?? 0)} icon={<DollarSign />} color="bg-amber-50 text-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Platform Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <OverviewRow label="Total Courses" value={stats?.totalCourses ?? 0} icon={<Clock />} />
              <OverviewRow label="Total Enrollments" value={stats?.totalEnrollments ?? 0} icon={<GraduationCap />} />
              <OverviewRow label="Total Payments" value={stats?.totalPayments ?? 0} icon={<DollarSign />} />
              <OverviewRow label="Blocked Users" value={stats?.blockedUsers ?? 0} icon={<ShieldAlert />} />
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
                <a href="/admin/users">View All Users</a>
              </Button>
              <Button className="w-full text-left" asChild>
                <a href="/admin/courses">Manage Courses</a>
              </Button>
              <Button className="w-full text-left" asChild>
                <a href="/admin/payments">View Payments</a>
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

function OverviewRow({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between p-2 rounded-lg border border-input">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded bg-muted text-muted-foreground">{icon}</div>
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
