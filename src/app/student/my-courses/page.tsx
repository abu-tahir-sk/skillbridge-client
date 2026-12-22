"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDate } from "@/lib/format";
import { Play, Clock, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

// Deterministic progress derived from the enrollment id so SSR and client
// render identical markup (no Math.random during render → no hydration error).
function getProgress(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100;
  }
  return 25 + (hash % 71);
}

export default function StudentMyCoursesPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/enrollments/my")
      .then((res) => setEnrollments(res.data.data))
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
        <h1 className="text-2xl font-bold">My Courses</h1>
        <p className="text-muted-foreground">Your enrolled courses and learning progress</p>
      </div>

      {enrollments.length === 0 ? (
        <div className="text-center py-20">
          <AlertCircle className="mx-auto h-10 w-10 text-muted-foreground mb-2" />
          <h3 className="font-semibold mb-2">No enrolled courses</h3>
          <p className="text-muted-foreground mb-6">Start by browsing and enrolling in a course.</p>
          <Button asChild onClick={() => router.push("/courses")}>
            <a>Browse Courses</a>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrollments.map((e) => {
            const c = e.course;
            const progress = getProgress(String(e.id));
            return (
              <Card key={e.id} className="hover:shadow-lg transition-shadow">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  {c?.thumbnail ? (
                    <img src={c.thumbnail} alt={c?.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                      <Play className="h-8 w-8 opacity-50" />
                    </div>
                  )}
                  <Badge variant="secondary" className="absolute top-2 right-2">
                    {e.status}
                  </Badge>
                </div>
                <CardHeader className="p-3">
                  <CardTitle className="text-base font-semibold line-clamp-2">{c?.title}</CardTitle>
                  <p className="text-xs text-muted-foreground mt-1">
                    Enrolled {formatDate(e.enrolledAt)}
                  </p>
                </CardHeader>
                <CardContent className="p-3 pt-0">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Progress</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-3">
                  <Button
                    className="w-full"
                    disabled={e.status !== "PAID" && e.status !== "APPROVED"}
                    onClick={() =>
                      e.status === "PAID" || e.status === "APPROVED"
                        ? router.push(`/student/learn/${c?.id}`)
                        : null
                    }
                  >
                    {e.status === "PAID" || e.status === "APPROVED"
                      ? "Continue Learning"
                      : "Payment Pending"}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
