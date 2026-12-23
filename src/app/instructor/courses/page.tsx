"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/services/api";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Play, BookOpen, AlertCircle, Eye } from "lucide-react";
import { formatPrice } from "@/lib/format";

export default function InstructorCoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/api/courses/instructor/my")
      .then((res) => setCourses(res.data.data || []))
      .catch(() => setError("Failed to load your courses."))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    setError("");
    try {
      await api.delete(`/api/courses/${id}`);
      setCourses((prev) => prev.filter((c) => c.id !== id));
      setConfirmId(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Could not delete course.");
    }
  };

  return (
    <DashboardShell
      role="INSTRUCTOR"
      title="My Courses"
      subtitle="Create, review, and manage your published and draft courses."
      action={
        <Button asChild size="sm">
          <Link href="/instructor/courses/create">
            <Plus className="h-3.5 w-3.5" />
            Create Course
          </Link>
        </Button>
      }
    >
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-xs text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="editorial-card h-72 bg-secondary/40" />
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="editorial-card flex flex-col items-center justify-center px-6 py-16 text-center">
          <BookOpen className="h-9 w-9 text-muted-foreground/60" />
          <h3 className="mt-3 text-base font-semibold">No courses created yet</h3>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Publish your first course to start welcoming students.
          </p>
          <Button asChild size="sm" className="mt-5">
            <Link href="/instructor/courses/create">Create your first course</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <div key={c.id} className="editorial-card flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] border-b border-border bg-secondary">
                {c.thumbnail ? (
                  <img src={c.thumbnail} alt={c.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    <Play className="h-8 w-8 opacity-40" />
                  </div>
                )}
                <Badge
                  variant={c.status === "PUBLISHED" ? "default" : "outline"}
                  className="absolute right-3 top-3 bg-background/90 text-foreground backdrop-blur-sm"
                >
                  {c.status}
                </Badge>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <p className="font-mono text-[11px] text-muted-foreground">{c.category}</p>
                <h3 className="mt-1 line-clamp-2 text-base font-bold text-foreground">{c.title}</h3>
                <p className="mt-2 line-clamp-2 flex-1 text-xs text-muted-foreground">
                  {c.description}
                </p>
                <div className="mt-4 flex items-center justify-between font-mono text-xs">
                  <span className="font-bold tabular-nums text-foreground">
                    {formatPrice(c.price)}
                  </span>
                  <span className="text-muted-foreground tabular-nums">
                    {c._count?.lessons ?? 0} lessons
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-border bg-secondary/35 p-3">
                <Button asChild size="sm" variant="outline" className="flex-1">
                  <Link href={`/instructor/courses/${c.id}/edit`}>Edit &amp; Lessons</Link>
                </Button>
                <Button asChild size="icon" variant="outline" title="Preview">
                  <Link href={`/courses/${c.id}`} aria-label="Preview course">
                    <Eye className="h-4 w-4" />
                  </Link>
                </Button>

                {confirmId === c.id ? (
                  <div className="flex items-center gap-1.5">
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(c.id)}>
                      Confirm
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setConfirmId(null)}>
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => setConfirmId(c.id)}
                    aria-label="Delete course"
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
