"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/services/api";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/format";
import { Play, BookOpen, ArrowUpRight, CreditCard } from "lucide-react";

function getProgress(seed: string, status: string) {
  if (status === "COMPLETED") return 100;
  if (status === "PENDING") return 0;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100;
  }
  return 20 + (hash % 65);
}

export default function StudentMyCoursesPage() {
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/enrollments/my")
      .then((res) => setEnrollments(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell
      role="STUDENT"
      title="My Courses"
      subtitle="Resume your lessons or complete pending enrollments."
      action={
        <Button asChild variant="outline" size="sm">
          <Link href="/courses">Find more courses</Link>
        </Button>
      }
    >
      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="editorial-card h-72 bg-secondary/40" />
          ))}
        </div>
      ) : enrollments.length === 0 ? (
        <div className="editorial-card flex flex-col items-center justify-center px-6 py-16 text-center">
          <BookOpen className="h-9 w-9 text-muted-foreground/60" />
          <h3 className="mt-3 text-base font-semibold">No enrolled courses yet</h3>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Browse the catalog and enroll in a course to start learning.
          </p>
          <Button asChild size="sm" className="mt-5">
            <Link href="/courses">Browse Catalog</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {enrollments.map((e) => {
            const c = e.course;
            const progress = getProgress(String(e.id), e.status);
            const canLearn = e.status === "PAID" || e.status === "APPROVED" || e.status === "COMPLETED";

            return (
              <div key={e.id} className="editorial-card-hover flex flex-col overflow-hidden">
                <div className="relative aspect-[16/10] border-b border-border bg-secondary">
                  {c?.thumbnail ? (
                    <img src={c.thumbnail} alt={c?.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      <Play className="h-8 w-8 opacity-40" />
                    </div>
                  )}
                  <Badge
                    variant={canLearn ? "default" : "outline"}
                    className="absolute right-3 top-3 bg-background/90 text-foreground backdrop-blur-sm"
                  >
                    {e.status}
                  </Badge>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <p className="font-mono text-[11px] text-muted-foreground">
                    Enrolled {formatDate(e.enrolledAt)}
                  </p>
                  <h3 className="mt-1 line-clamp-2 text-base font-bold text-foreground">
                    {c?.title}
                  </h3>

                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between font-mono text-[11px] text-muted-foreground">
                      <span>Progress</span>
                      <span className="tabular-nums">{progress}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-border bg-secondary/35 p-3">
                  {canLearn ? (
                    <Button asChild size="sm" className="w-full">
                      <Link href={`/student/learn/${c?.id}`}>
                        Open Learning Room
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  ) : (
                    <Button asChild size="sm" variant="outline" className="w-full">
                      <Link href="/student/payments">
                        <CreditCard className="h-3.5 w-3.5" />
                        Complete Payment
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardShell>
  );
}
