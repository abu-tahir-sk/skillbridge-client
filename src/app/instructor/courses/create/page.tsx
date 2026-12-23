"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "@/services/api";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, "Enter a valid price (e.g. 49.99)"),
  category: z.string().min(1, "Category is required"),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  thumbnail: z.string().url("Must be a valid image URL").optional().or(z.literal("")),
});

export default function CreateCoursePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { level: "BEGINNER", category: "Web Development" },
  });

  const onSubmit = async (data: z.infer<typeof schema>) => {
    setError("");
    setLoading(true);
    try {
      await api.post("/api/courses", {
        ...data,
        price: parseFloat(data.price),
        thumbnail: data.thumbnail || undefined,
        instructorId: user?.id,
        status: "PUBLISHED",
      });
      router.push("/instructor/courses");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create course.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell
      role="INSTRUCTOR"
      title="Create New Course"
      subtitle="Publish a structured course to the SkillBridge catalog."
      action={
        <Button asChild variant="outline" size="sm">
          <Link href="/instructor/courses">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to courses
          </Link>
        </Button>
      }
    >
      <div className="editorial-card max-w-2xl p-6 sm:p-8">
        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="title">Course Title</Label>
              <Input
                id="title"
                placeholder="e.g. Complete React Architecture"
                {...register("title")}
                className={errors.title ? "border-destructive" : ""}
              />
              {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                {...register("category")}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="Web Development">Web Development</option>
                <option value="Data Science">Data Science</option>
                <option value="Design">Design</option>
                <option value="Business">Business</option>
                <option value="Marketing">Marketing</option>
                <option value="Programming">Programming</option>
              </select>
              {errors.category && (
                <p className="text-xs text-destructive">{errors.category.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Course Description</Label>
            <textarea
              id="description"
              rows={4}
              placeholder="Outline what students will build and learn in this course..."
              {...register("description")}
              className={`w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring ${
                errors.description ? "border-destructive" : "border-input"
              }`}
            />
            {errors.description && (
              <p className="text-xs text-destructive">{errors.description.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="price">Price (USD)</Label>
              <Input
                id="price"
                placeholder="49.99"
                {...register("price")}
                className={errors.price ? "border-destructive" : ""}
              />
              {errors.price && <p className="text-xs text-destructive">{errors.price.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="level">Difficulty Level</Label>
              <select
                id="level"
                {...register("level")}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="BEGINNER">Beginner</option>
                <option value="INTERMEDIATE">Intermediate</option>
                <option value="ADVANCED">Advanced</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="thumbnail">Thumbnail Image URL (optional)</Label>
            <Input
              id="thumbnail"
              placeholder="https://images.unsplash.com/..."
              {...register("thumbnail")}
              className={errors.thumbnail ? "border-destructive" : ""}
            />
            {errors.thumbnail && (
              <p className="text-xs text-destructive">{errors.thumbnail.message}</p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
            <Button asChild variant="outline">
              <Link href="/instructor/courses">Cancel</Link>
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Publishing..." : "Publish Course"}
            </Button>
          </div>
        </form>
      </div>
    </DashboardShell>
  );
}
