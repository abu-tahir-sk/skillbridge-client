"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api";
import type { Course, Lesson } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDate } from "@/lib/format";
import { Play, Star, Users, Clock, Mail, CheckCircle2, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function CourseDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadCourse();
  }, [params.id]);

  const loadCourse = async () => {
    try {
      const [cRes, lRes] = await Promise.all([
        api.get(`/api/courses/${params.id}`),
        api.get(`/api/lessons/courses/${params.id}/lessons`),
      ]);
      setCourse(cRes.data.data);
      setLessons(lRes.data.data);
    } catch (err: any) {
      setError("Failed to load course");
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      router.push(`/login?callbackUrl=/courses/${params.id}`);
      return;
    }
    setEnrolling(true);
    setError("");
    setSuccess("");
    try {
      await api.post("/api/enrollments", { courseId: params.id });
      setSuccess("Enrollment created! Proceed to payment to activate.");
      router.push(`/student/payments`);
    } catch (err: any) {
      setError(err.response?.data?.message || "Enrollment failed");
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex flex-col items-center gap-2 animate-pulse">
          <div className="w-64 h-40 rounded-xl bg-muted" />
          <div className="w-48 h-6 rounded-lg bg-muted" />
        </div>
      </div>
    );
  }

  if (!course || error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-muted-foreground mb-2" />
        <p className="text-muted-foreground">{error || "Course not found"}</p>
      </div>
    );
  }

  const isEnrolled = lessons.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Course info */}
        <div className="lg:col-span-8 space-y-6">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted">
            {course.thumbnail ? (
              <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                <Play className="h-10 w-10 opacity-50" />
              </div>
            )}
            <div className="absolute top-4 right-4 flex gap-2">
              <Badge variant="secondary">{course.category}</Badge>
              <Badge variant="outline">{course.level}</Badge>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight">{course.title}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
              <Badge variant="outline">{course.level}</Badge>
              <span className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-400" />
                {4.5}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {course._count?.enrollments ?? 0} students
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {course._count?.lessons ?? 0} lessons
              </span>
            </div>
            <p className="mt-4 text-lg text-foreground">{course.description}</p>
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-violet-500/10 to-transparent px-5 py-4">
              <span className="text-3xl font-extrabold text-primary">{formatPrice(course.price)}</span>
              <span className="text-muted-foreground line-through text-sm">{formatPrice(
                Number(course.price) * 1.5
              )}</span>
              <Badge className="ml-auto border-0 bg-emerald-500/15 text-emerald-700">Lifetime access</Badge>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Instructor</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="gradient-primary flex h-11 w-11 items-center justify-center rounded-full font-semibold text-white shadow-glow">
                  {course.instructor?.name?.charAt(0) || "I"}
                </div>
                <div>
                  <p className="font-semibold">{course.instructor?.name || "Instructor"}</p>
                  <p className="text-xs text-muted-foreground">{course.instructor?.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Enroll action */}
          <Card>
            <CardHeader>
              <CardTitle>Enroll in this Course</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {success ? (
                <div className="flex items-center gap-2 text-green-700 bg-green-50 rounded-lg p-3 mb-4">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>{success}</span>
                </div>
              ) : error ? (
                <div className="flex items-center gap-2 text-red-700 bg-red-50 rounded-lg p-3 mb-4">
                  <AlertCircle className="h-5 w-5" />
                  <span>{error}</span>
                </div>
              ) : null}
              <Button
                className="gradient-primary w-full py-6 text-lg font-semibold shadow-glow hover:opacity-90"
                onClick={handleEnroll}
                disabled={enrolling || !isAuthenticated}
              >
                {enrolling ? "Processing..." : isAuthenticated ? "Enroll Now" : "Login to Enroll"}
              </Button>
              {!isAuthenticated && (
                <p className="mt-3 text-xs text-muted-foreground text-center">
                  Create an account or log in to enroll in this course.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right: Lessons sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Course Lessons</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-input">
                {lessons.map((lesson) => (
                  <div key={lesson.id} className="p-4 hover:bg-accent transition cursor-pointer group">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs text-muted-foreground">
                          {lesson.position + 1}
                        </div>
                        <p className="text-sm font-medium line-clamp-1">{lesson.title}</p>
                      </div>
                      <Play className="h-4 w-4 text-muted-foreground group-hover:text-indigo-600" />
                    </div>
                    {lesson.content && (
                      <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
                        {lesson.content}
                      </p>
                    )}
                  </div>
                ))}
                {lessons.length === 0 && (
                  <div className="p-6 text-center text-muted-foreground text-sm">
                    No lessons available yet.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Course Details</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>Published: {formatDate(course.createdAt ?? new Date().toISOString())}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>Category: {course.category}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
