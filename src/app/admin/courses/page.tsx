"use client";

"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/format";
import { Play, Users, Clock } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/dashboard/admin/courses")
      .then((res) => setCourses(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-2 animate-pulse">
          <div className="w-64 h-6 rounded bg-muted" />
        </div>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Manage Courses</h1>
          <p className="text-muted-foreground">All platform courses</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Course List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-input text-sm text-muted-foreground">
                  <th className="pb-3">Course</th>
                  <th className="pb-3">Instructor</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3">Price</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Enrollments</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-input">
                {courses.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center text-muted-foreground py-8">
                      No courses found.
                    </td>
                  </tr>
                ) : (
                  courses.map((c) => (
                    <tr key={c.id} className="hover:bg-accent transition">
                      <td className="py-3">
                        <p className="font-medium">{c.title}</p>
                        <p className="text-xs text-muted-foreground">{c.description.slice(0, 60)}...</p>
                      </td>
                      <td className="py-3">{c.instructor?.name || "Unknown"}</td>
                      <td className="py-3">{c.category}</td>
                      <td className="py-3 font-medium">{formatPrice(c.price)}</td>
                      <td className="py-3">
                        <Badge
                          variant={
                            c.status === "PUBLISHED"
                              ? "secondary"
                              : c.status === "DRAFT"
                                ? "outline"
                                : "destructive"
                          }
                        >
                          {c.status}
                        </Badge>
                      </td>
                      <td className="py-3">{c._count?.enrollments ?? 0}</td>
                      <td className="py-3 text-right">
                        <Button size="sm" asChild>
                          <a href={`/courses/${c.id}`}>View</a>
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
