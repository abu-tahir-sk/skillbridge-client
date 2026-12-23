"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/services/api";
import type { Course, Lesson } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDate } from "@/lib/format";
import {
  Play,
  Star,
  Users,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ShieldCheck,
  Lock,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function CourseDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    const loadCourse = async () => {
      setLoading(true);
      setError("");
      try {
        const [cRes, lRes] = await Promise.all([
          api.get(`/api/courses/${params.id}`),
          api.get(`/api/lessons/courses/${params.id}/lessons`).catch(() => ({ data: { data: [] } })),
        ]);
        setCourse(cRes.data.data);
        setLessons(lRes.data?.data || []);
      } catch {
        setError("Course not found or could not be loaded.");
      } finally {
        setLoading(false);
      }
    };
    loadCourse();
  }, [params.id]);

  const handleEnrollAndPay = async () => {
    if (!isAuthenticated) {
      router.push(`/login?callbackUrl=/courses/${params.id}`);
      return;
    }

    setEnrolling(true);
    setError("");
    setInfo("");
    try {
      // 1. Create enrollment record (server enforces no duplicate enrollment)
      await api.post("/api/enrollments", { courseId: params.id });

      // 2. Initiate Stripe Checkout session
      const payRes = await api.post("/api/payments/create", { courseId: params.id });
      const checkoutUrl = payRes.data?.data?.url;

      if (checkoutUrl) {
        window.location.href = checkoutUrl;
        return;
      }

      setInfo("Enrollment recorded. Complete payment from your Payments page.");
      router.push("/student/payments");
    } catch (err: any) {
      const msg = err.response?.data?.message || "Enrollment failed";
      if (msg.toLowerCase().includes("already enrolled")) {
        router.push("/student/my-courses");
        return;
      }
      setError(msg);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 py-6 animate-pulse">
        <div className="h-4 w-32 rounded bg-secondary" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="aspect-video rounded-xl bg-secondary" />
            <div className="h-8 w-2/3 rounded bg-secondary" />
            <div className="h-4 w-full rounded bg-secondary" />
          </div>
          <div className="h-80 rounded-xl bg-secondary lg:col-span-4" />
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="editorial-card mx-auto my-12 max-w-lg px-6 py-14 text-center">
        <AlertCircle className="mx-auto h-9 w-9 text-muted-foreground" />
        <h2 className="mt-3 text-lg font-semibold">Course unavailable</h2>
        <p className="mt-1 text-sm text-muted-foreground">{error || "We could not find this course."}</p>
        <Button asChild variant="outline" size="sm" className="mt-5">
          <Link href="/courses">Back to catalog</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <Link
        href="/courses"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to catalog
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Course overview & syllabus */}
        <div className="space-y-8 lg:col-span-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">{course.category}</Badge>
              <Badge variant="secondary" className="uppercase">
                {course.level}
              </Badge>
            </div>

            <h1 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
              {course.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                <span className="font-semibold text-foreground">4.8</span> rating
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Users className="h-3.5 w-3.5" />
                {course._count?.enrollments ?? 0} students
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <BookOpen className="h-3.5 w-3.5" />
                {course._count?.lessons ?? lessons.length} lessons
              </span>
            </div>
          </div>

          <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-secondary">
            {course.thumbnail ? (
              <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                <Play className="h-10 w-10 opacity-40" />
              </div>
            )}
          </div>

          <div className="editorial-card p-6">
            <h2 className="text-base font-bold text-foreground">About this course</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
              {course.description}
            </p>
          </div>

          {/* Syllabus */}
          <div className="editorial-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-base font-bold text-foreground">Curriculum</h2>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {lessons.length} lessons
              </span>
            </div>
            <div className="divide-y divide-border">
              {lessons.length === 0 ? (
                <div className="px-6 py-10 text-center text-sm text-muted-foreground">
                  Lessons will appear here once published by the instructor.
                </div>
              ) : (
                lessons.map((lesson, idx) => (
                  <div key={lesson.id} className="flex items-start justify-between gap-4 px-6 py-4">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-secondary font-mono text-xs font-semibold text-foreground tabular-nums">
                        {String(lesson.position ?? idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-foreground">{lesson.title}</p>
                        {lesson.content && (
                          <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                            {lesson.content}
                          </p>
                        )}
                      </div>
                    </div>
                    <Lock className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right: Sticky Checkout & Instructor Card */}
        <div className="space-y-6 lg:col-span-4">
          <div className="editorial-card sticky top-24 p-6">
            <div className="flex items-baseline justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Course Tuition
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-foreground">
                  {Number(course.price) === 0 ? "Free" : formatPrice(course.price)}
                </p>
              </div>
              <Badge variant="secondary">Lifetime Access</Badge>
            </div>

            <ul className="mt-5 space-y-2.5 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                Full access to all {course._count?.lessons ?? lessons.length} lessons
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                Verified enrollment &amp; payment receipt
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
                Secured by Stripe Checkout
              </li>
            </ul>

            {info && (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/10 p-3 text-xs text-primary">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{info}</span>
              </div>
            )}

            {error && (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button
              size="lg"
              className="mt-6 w-full"
              onClick={handleEnrollAndPay}
              disabled={enrolling}
            >
              {enrolling
                ? "Preparing checkout..."
                : isAuthenticated
                  ? "Enroll & Pay Online"
                  : "Sign in to Enroll"}
            </Button>

            {!isAuthenticated && (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                You will return to this course right after signing in.
              </p>
            )}

            {/* Instructor Info */}
            <div className="mt-6 border-t border-border pt-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Instructor
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 font-semibold text-primary">
                  {course.instructor?.name?.charAt(0)?.toUpperCase() || "I"}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {course.instructor?.name || "SkillBridge Instructor"}
                  </p>
                  <p className="truncate font-mono text-[11px] text-muted-foreground">
                    Published {formatDate(course.createdAt ?? new Date().toISOString())}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
