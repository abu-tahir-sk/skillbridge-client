"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, ArrowLeft, CheckCircle2, Plus, Trash2, Video } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "@/services/api";

const courseSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, "Enter a valid price"),
  category: z.string().min(1, "Category is required"),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  thumbnail: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

const lessonSchema = z.object({
  title: z.string().min(3, "Lesson title must be at least 3 characters"),
  videoUrl: z.string().url("Enter a valid video URL").optional().or(z.literal("")),
  content: z.string().optional(),
});

export default function EditCoursePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [lessons, setLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [addingLesson, setAddingLesson] = useState(false);
  const [banner, setBanner] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const courseForm = useForm<z.infer<typeof courseSchema>>({
    resolver: zodResolver(courseSchema),
  });

  const lessonForm = useForm<z.infer<typeof lessonSchema>>({
    resolver: zodResolver(lessonSchema),
  });

  const loadCourse = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(`/api/courses/${params.id}`);
      const c = res.data.data;
      courseForm.reset({
        title: c.title,
        description: c.description,
        price: String(c.price),
        category: c.category,
        level: c.level,
        status: c.status,
        thumbnail: c.thumbnail || "",
      });
      setLessons(c.lessons || []);
    } catch {
      setBanner({ type: "error", text: "Could not load course details." });
    } finally {
      setLoading(false);
    }
  }, [params.id, courseForm]);

  useEffect(() => {
    loadCourse();
  }, [loadCourse]);

  const onSaveCourse = async (data: z.infer<typeof courseSchema>) => {
    setSaving(true);
    setBanner(null);
    try {
      await api.put(`/api/courses/${params.id}`, {
        ...data,
        price: parseFloat(data.price),
        thumbnail: data.thumbnail || undefined,
      });
      setBanner({ type: "success", text: "Course details updated." });
      router.refresh();
    } catch (err: any) {
      setBanner({
        type: "error",
        text: err.response?.data?.message || "Failed to update course.",
      });
    } finally {
      setSaving(false);
    }
  };

  const onAddLesson = async (data: z.infer<typeof lessonSchema>) => {
    setAddingLesson(true);
    setBanner(null);
    try {
      const res = await api.post(`/api/lessons/courses/${params.id}/lessons`, {
        title: data.title,
        videoUrl: data.videoUrl || undefined,
        content: data.content || undefined,
        position: lessons.length,
      });
      setLessons((prev) => [...prev, res.data.data]);
      lessonForm.reset({ title: "", videoUrl: "", content: "" });
      setBanner({ type: "success", text: "Lesson added to syllabus." });
    } catch (err: any) {
      setBanner({
        type: "error",
        text: err.response?.data?.message || "Failed to add lesson.",
      });
    } finally {
      setAddingLesson(false);
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    setBanner(null);
    try {
      await api.delete(`/api/lessons/${lessonId}`);
      setLessons((prev) => prev.filter((l) => l.id !== lessonId));
      setBanner({ type: "success", text: "Lesson removed." });
    } catch (err: any) {
      setBanner({
        type: "error",
        text: err.response?.data?.message || "Failed to delete lesson.",
      });
    }
  };

  return (
    <DashboardShell
      role="INSTRUCTOR"
      title="Edit Course & Syllabus"
      subtitle="Update course metadata, pricing, publication status, and manage lessons."
      action={
        <Button asChild variant="outline" size="sm">
          <Link href="/instructor/courses">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to courses
          </Link>
        </Button>
      }
    >
      {banner && (
        <div
          className={`flex items-center gap-2 rounded-xl border p-3.5 text-xs ${
            banner.type === "success"
              ? "border-primary/30 bg-primary/10 text-primary"
              : "border-destructive/30 bg-destructive/10 text-destructive"
          }`}
        >
          {banner.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{banner.text}</span>
        </div>
      )}

      {loading ? (
        <div className="editorial-card h-80 animate-pulse bg-secondary/40" />
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Course Metadata Form */}
          <div className="editorial-card p-6 lg:col-span-7">
            <h2 className="mb-4 text-base font-bold">Course Details</h2>
            <form onSubmit={courseForm.handleSubmit(onSaveCourse)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="title">Title</Label>
                <Input id="title" {...courseForm.register("title")} />
                {courseForm.formState.errors.title && (
                  <p className="text-xs text-destructive">
                    {courseForm.formState.errors.title.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    {...courseForm.register("category")}
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="Web Development">Web Development</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Design">Design</option>
                    <option value="Business">Business</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Programming">Programming</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="price">Price (USD)</Label>
                  <Input id="price" {...courseForm.register("price")} />
                  {courseForm.formState.errors.price && (
                    <p className="text-xs text-destructive">
                      {courseForm.formState.errors.price.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="level">Level</Label>
                  <select
                    id="level"
                    {...courseForm.register("level")}
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="BEGINNER">Beginner</option>
                    <option value="INTERMEDIATE">Intermediate</option>
                    <option value="ADVANCED">Advanced</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="status">Status</Label>
                  <select
                    id="status"
                    {...courseForm.register("status")}
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="PUBLISHED">Published</option>
                    <option value="DRAFT">Draft</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="description">Description</Label>
                <textarea
                  id="description"
                  rows={4}
                  {...courseForm.register("description")}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
                {courseForm.formState.errors.description && (
                  <p className="text-xs text-destructive">
                    {courseForm.formState.errors.description.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="thumbnail">Thumbnail URL</Label>
                <Input id="thumbnail" {...courseForm.register("thumbnail")} />
              </div>

              <Button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </form>
          </div>

          {/* Lessons CRUD Panel */}
          <div className="space-y-6 lg:col-span-5">
            <div className="editorial-card p-6">
              <h2 className="mb-4 text-base font-bold">Add Lesson</h2>
              <form onSubmit={lessonForm.handleSubmit(onAddLesson)} className="space-y-3">
                <div className="space-y-1">
                  <Label htmlFor="lesson-title">Lesson Title</Label>
                  <Input
                    id="lesson-title"
                    placeholder="e.g. Introduction to Hooks"
                    {...lessonForm.register("title")}
                  />
                  {lessonForm.formState.errors.title && (
                    <p className="text-xs text-destructive">
                      {lessonForm.formState.errors.title.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <Label htmlFor="lesson-video">Video URL (MP4)</Label>
                  <Input
                    id="lesson-video"
                    placeholder="https://..."
                    {...lessonForm.register("videoUrl")}
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="lesson-content">Lesson Notes</Label>
                  <textarea
                    id="lesson-content"
                    rows={2}
                    placeholder="Key takeaways for students..."
                    {...lessonForm.register("content")}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <Button type="submit" size="sm" className="w-full" disabled={addingLesson}>
                  <Plus className="h-3.5 w-3.5" />
                  {addingLesson ? "Adding..." : "Add Lesson"}
                </Button>
              </form>
            </div>

            <div className="editorial-card overflow-hidden">
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <h3 className="text-sm font-bold">Current Syllabus</h3>
                <Badge variant="secondary">{lessons.length} lessons</Badge>
              </div>
              <div className="divide-y divide-border">
                {lessons.length === 0 ? (
                  <p className="p-6 text-center text-xs text-muted-foreground">
                    No lessons added yet.
                  </p>
                ) : (
                  lessons.map((l, idx) => (
                    <div key={l.id} className="flex items-center justify-between gap-3 px-5 py-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="font-mono text-xs text-muted-foreground">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{l.title}</p>
                          {l.videoUrl && (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
                              <Video className="h-3 w-3" /> Video attached
                            </span>
                          )}
                        </div>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDeleteLesson(l.id)}
                        aria-label="Delete lesson"
                      >
                        <Trash2 className="h-3.5 w-3.5 text-destructive" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
