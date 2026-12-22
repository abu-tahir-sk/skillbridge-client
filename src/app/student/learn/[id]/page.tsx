"use client";

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Video, FileText, Clock, CheckCircle2 } from "lucide-react";

export default function LearnRoomPage({ params }: { params: { id: string } }) {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push(`/login?callbackUrl=/student/learn/${params.id}`);
      return;
    }
    loadData();
  }, [params.id, isAuthenticated, router]);

  const loadData = async () => {
    try {
      const [cRes, lRes] = await Promise.all([
        api.get(`/api/courses/${params.id}`),
        api.get(`/api/lessons/courses/${params.id}/lessons`),
      ]);
      setCourse(cRes.data.data);
      setLessons(lRes.data.data);
      if (lRes.data.data.length > 0 && !activeLessonId) {
        setActiveLessonId(lRes.data.data[0].id);
      }
    } catch (err: any) {
      if (err.response?.status === 403 || err.response?.status === 404) {
        router.push("/student/my-courses");
      }
    } finally {
      setLoading(false);
    }
  };

  const lesson = lessons.find((l) => l.id === activeLessonId);

  if (loading)
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col items-center gap-2 animate-pulse">
          <div className="w-64 h-36 rounded-2xl bg-muted" />
          <div className="w-48 h-6 rounded-lg bg-muted" />
        </div>
      </div>
    );

  if (!course)
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground">Course not available.</p>
        <Button asChild onClick={() => router.push("/student/my-courses")}>
          <a>Back to My Courses</a>
        </Button>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <nav className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
        <Button asChild size="sm" variant="ghost">
          <a href="/student/my-courses">My Courses</a>
        </Button>
        <span>/</span>
        <h1 className="text-lg font-semibold">{course.title}</h1>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Video player */}
        <div className="lg:col-span-8 space-y-6">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black">
            {lesson?.videoUrl ? (
              <video
                controls
                autoPlay
                className="w-full h-full object-cover"
                poster={course.thumbnail || undefined}
              >
                <source src={lesson.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground bg-gray-900">
                <Video className="h-12 w-12 mb-2 opacity-50" />
                <p>No video available for this lesson.</p>
              </div>
            )}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">{lesson?.title || "Select a lesson"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{lesson?.content || ""}</p>
              {lesson && (
                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Lesson {lesson.position + 1} of {lessons.length}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              onClick={() => {
                const idx = lessons.findIndex((l) => l.id === activeLessonId);
                if (idx > 0) setActiveLessonId(lessons[idx - 1].id);
              }}
              disabled={activeLessonId === null || lessons.findIndex((l) => l.id === activeLessonId) <= 0}
            >
              Previous
            </Button>
            <Button
              onClick={() => {
                const idx = lessons.findIndex((l) => l.id === activeLessonId);
                if (idx < lessons.length - 1) setActiveLessonId(lessons[idx + 1].id);
              }}
              disabled={
                activeLessonId === null ||
                lessons.findIndex((l) => l.id === activeLessonId) >= lessons.length - 1
              }
            >
              Next
            </Button>
          </div>
        </div>

        {/* Lessons list */}
        <div className="lg:col-span-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lessons</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-input max-h-[60vh] overflow-y-auto">
                {lessons.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setActiveLessonId(l.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition ${
                      activeLessonId === l.id
                        ? "bg-indigo-50 text-indigo-700 font-medium border-l-2 border-indigo-600"
                        : "text-muted-foreground hover:bg-accent"
                    }`}
                  >
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs text-muted-foreground">
                      {l.position + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium line-clamp-1">{l.title}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {l.content ? l.content.slice(0, 60) + "..." : "No description"}
                      </p>
                    </div>
                    {activeLessonId === l.id && <CheckCircle2 className="h-4 w-4 text-indigo-600" />}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Course Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{lessons.length} lessons</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Play className="h-4 w-4 text-muted-foreground" />
                <span>{course.category}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
