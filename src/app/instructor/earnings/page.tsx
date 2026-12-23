"use client";

import { useEffect, useState, useCallback } from "react";
import api from "@/services/api";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDate } from "@/lib/format";
import { DollarSign, Users, BookOpen, AlertCircle } from "lucide-react";

const ENROLLMENT_STATUSES = ["PENDING", "PAID", "APPROVED", "COMPLETED", "CANCELLED"] as const;

export default function InstructorEarningsPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = useCallback(() => {
    api
      .get("/api/dashboard/instructor")
      .then((res) => setStats(res.data.data))
      .catch(() => setError("Failed to load instructor earnings."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const handleStatusChange = async (enrollmentId: string, status: string) => {
    setError("");
    try {
      await api.patch(`/api/enrollments/${enrollmentId}/status`, { status });
      loadStats();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update enrollment status.");
    }
  };

  const enrollments = stats?.recentEnrollments || [];
  const totalEarnings = Number(stats?.totalEarnings ?? 0);

  return (
    <DashboardShell
      role="INSTRUCTOR"
      title="Earnings & Enrollments"
      subtitle="Revenue summary and student enrollment status workflow across your courses."
    >
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-xs text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="editorial-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Total Revenue
            </span>
            <DollarSign className="h-4 w-4 text-primary" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums">
            {formatPrice(totalEarnings)}
          </p>
        </div>

        <div className="editorial-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Total Students
            </span>
            <Users className="h-4 w-4 text-accent" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums">
            {stats?.totalStudents ?? 0}
          </p>
        </div>

        <div className="editorial-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Published Courses
            </span>
            <BookOpen className="h-4 w-4 text-primary" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums">
            {stats?.publishedCourses ?? 0}
          </p>
        </div>
      </div>

      <div className="editorial-card overflow-hidden">
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-base font-bold">Student Enrollments &amp; Status Flow</h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-muted-foreground">Loading enrollments...</div>
        ) : enrollments.length === 0 ? (
          <div className="px-6 py-14 text-center text-sm text-muted-foreground">
            No student enrollments recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Course</th>
                  <th className="px-5 py-3">Current Status</th>
                  <th className="px-5 py-3">Update Status</th>
                  <th className="px-5 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {enrollments.map((e: any) => (
                  <tr key={e.id} className="hover:bg-secondary/25">
                    <td className="px-5 py-3.5 font-medium">{e.student?.name || "Student"}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">
                      {e.course?.title || "Course"}
                    </td>
                    <td className="px-5 py-3.5">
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
                    </td>
                    <td className="px-5 py-3.5">
                      <select
                        aria-label={`Update status for ${e.student?.name || "student"}`}
                        value={e.status}
                        onChange={(ev) => handleStatusChange(e.id, ev.target.value)}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs outline-none focus:border-primary"
                      >
                        {ENROLLMENT_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground">
                      {formatDate(e.enrolledAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
