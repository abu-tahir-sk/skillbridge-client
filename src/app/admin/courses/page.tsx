"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/services/api";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/format";
import { ArrowUpRight } from "lucide-react";

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/dashboard/admin/courses")
      .then((res) => setCourses(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell
      role="ADMIN"
      title="Course Inventory"
      subtitle="Review all courses published across the platform."
    >
      <div className="editorial-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-muted-foreground">Loading courses...</div>
        ) : courses.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">No courses found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3">Course</th>
                  <th className="px-5 py-3">Instructor</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Price</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Enrolled</th>
                  <th className="px-5 py-3 text-right">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {courses.map((c) => (
                  <tr key={c.id} className="hover:bg-secondary/25">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-foreground">{c.title}</p>
                      <p className="max-w-xs truncate text-xs text-muted-foreground">
                        {c.description}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground">
                      {c.instructor?.name || "Instructor"}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs">{c.category}</td>
                    <td className="px-5 py-3.5 font-mono font-semibold tabular-nums">
                      {formatPrice(c.price)}
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge
                        variant={
                          c.status === "PUBLISHED"
                            ? "default"
                            : c.status === "ARCHIVED"
                              ? "destructive"
                              : "outline"
                        }
                      >
                        {c.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 font-mono tabular-nums">
                      {c._count?.enrollments ?? 0}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/courses/${c.id}`}>
                          Open
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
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
