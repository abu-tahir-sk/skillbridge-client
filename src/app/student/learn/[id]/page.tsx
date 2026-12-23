"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Video, FileText, Play } from "lucide-react";

export default function LearnRoomPage({ params }: { params: { id: string } }) {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      router.push(`/login?callbackUrl=/student/learn/${params.id}`);
      return;
    }

    const loadData = async () => {
      try {
        const [cRes, lRes] = await Promise.all([
          api.get(`/api/courses/${params.id}`),
          api.get(`/api/lessons/courses/${params.id}/lessons`),
        ]);
        setCourse(cRes.data.data);
        const list = lRes.data.data || [];
        setLessons(list);
        if (list.length > 0) {
          setActiveLessonId(list[0].id);
        }
      } catch (err: any) {
        if (err.response?.status === 403 || err.response?.status === 404) {
          router.push("/student/my-courses");
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [params.id, isAuthenticated, authLoading, router]);

  const lesson = lessons.find((l) => l.id === activeLessonId);

  if (loading || authLoading) {
    return (
      <div className="space-y-4 py-8 animate-pulse">
        <div className="h-5 w-48 rounded bg-secondary" />
        <div className="aspect-video rounded-xl bg-secondary" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="editorial-card mx-auto my-12 max-w-md px-6 py-12 text-center">
        <p className="text-sm text-muted-foreground">Course content is not available.</p>
        <Button asChild variant="outline" size="sm" className="mt-4">
          <Link href="/student/my-courses">Back to My Courses</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <Button asChild size="sm" variant="outline">
            <Link href="/student/my-courses">
              <ArrowLeft className="h-3.5 w-3.5" />
              My Courses
            </Link>
          </Button>
          <h1 className="font-serif text-2xl tracking-tight text-foreground">{course.title}</h1>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {lessons.length} lessons
        </span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Video & Notes */}
        <div className="space-y-6 lg:col-span-8">
          <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-zinc-950">
            {lesson?.videoUrl ? (
              <video
                key={lesson.id}
                controls
                className="h-full w-full object-cover"
                poster={course.thumbnail || undefined}
              >
                <source src={lesson.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center text-zinc-400">
                <Video className="mb-2 h-10 w-10 opacity-50" />
                <p className="text-sm">No video attached to this lesson.</p>
              </div>
            )}
          </div>

          {lesson && (
            <div className="editorial-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-primary">
                <FileText className="h-3.5 w-3.5" />
                <span>Lesson {lesson.position + 1}</span>
              </div>
              <h2 className="mt-1.5 text-xl font-bold text-foreground">{lesson.title}</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                {lesson.content || "No additional written notes for this lesson."}
              </p>
            </div>
          )}
        </div>

        {/* Lesson Sidebar */}
        <div className="lg:col-span-4">
          <div className="editorial-card overflow-hidden">
            <div className="border-b border-border px-4 py-3.5">
              <h3 className="text-sm font-bold text-foreground">Course Syllabus</h3>
            </div>
            <div className="divide-y divide-border">
              {lessons.length === 0 ? (
                <p className="p-6 text-center text-xs text-muted-foreground">No lessons yet.</p>
              ) : (
                lessons.map((item, idx) => {
                  const active = item.id === activeLessonId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveLessonId(item.id)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                        active ? "bg-primary/10 text-primary" : "hover:bg-secondary/50"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold ${
                            active
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="truncate text-sm font-medium">{item.title}</span>
                      </div>
                      <Play className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
