"use client";

"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Edit2, Play } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { useRouter } from "next/navigation";

export default function InstructorCoursesPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/courses/instructor/my")
      .then((res) => setCourses(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      await api.delete(`/api/courses/${id}`);
      setCourses(courses.filter((c) => c.id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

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
          <h1 className="text-2xl font-bold">My Courses</h1>
          <p className="text-muted-foreground">Manage your courses</p>
        </div>
        <Button
          asChild
          onClick={() => router.push("/instructor/courses/create")}
        >
          <a>
            <Plus className="mr-2 h-4 w-4" /> Create Course
          </a>
        </Button>
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-input rounded-2xl">
          <Play className="mx-auto h-10 w-10 text-muted-foreground mb-2" />
          <h3 className="font-semibold mb-2">No courses yet</h3>
          <p className="text-muted-foreground mb-6">Create your first course to start teaching.</p>
          <Button asChild>
            <a href="/instructor/courses/create">Create Course</a>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c) => (
            <Card key={c.id} className="hover:shadow-lg transition-shadow">
              <div className="relative aspect-video overflow-hidden bg-muted">
                {c.thumbnail ? (
                  <img src={c.thumbnail} alt={c.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                    <Play className="h-8 w-8 opacity-50" />
                  </div>
                )}
                <Badge variant="outline" className="absolute top-2 right-2">
                  {c.status}
                </Badge>
              </div>
              <CardHeader className="p-3">
                <CardTitle className="text-base font-semibold line-clamp-2">{c.title}</CardTitle>
                <p className="text-xs text-muted-foreground mt-1">{c.category}</p>
              </CardHeader>
              <CardContent className="p-3 pt-0">
                <p className="text-xs text-muted-foreground line-clamp-2">{c.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-bold">{formatPrice(c.price)}</span>
                  <span className="text-xs text-muted-foreground">
                    {c._count?.lessons ?? 0} lessons
                  </span>
                </div>
              </CardContent>
              <CardFooter className="p-3">
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    asChild
                    onClick={(e) => {
                      e.preventDefault();
                      router.push(`/instructor/courses/${c.id}/edit`);
                    }}
                  >
                    <a>Edit</a>
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(c.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
