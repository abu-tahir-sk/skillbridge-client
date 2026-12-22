"use client";

import { useState, useEffect } from "react";
import { CourseCard } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import api from "@/services/api";
import type { Course } from "@/types";

const LEVELS = ["BEGINNER", "INTERMEDIATE", "ADVANCED"];

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 8, totalPages: 0 });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [sort, setSort] = useState("createdAt");
  const [loading, setLoading] = useState(false);

  // Pre-fill filters from the URL (?search=...&category=...) after mount so
  // server-rendered and client-rendered markup stay identical.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const q = sp.get("search");
    const cat = sp.get("category");
    const lvl = sp.get("level");
    if (q) setSearch(q);
    if (cat) setCategory(cat);
    if (lvl) setLevel(lvl.toUpperCase());
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = {
        page: String(meta.page),
        limit: String(meta.limit),
        sort,
      };
      if (search) params.search = search;
      if (category) params.category = category;
      if (level) params.level = level;

      const res = await api.get("/api/courses", { params });
      setCourses(res.data.data);
      setMeta((prev) => ({ ...prev, ...res.data.meta }));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [search, category, level, sort, meta.page]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8 flex flex-col items-start gap-6 lg:flex-row lg:items-end">
        <div className="flex-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Course Catalog
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Explore <span className="gradient-text">All Courses</span>
          </h1>
          <p className="mt-2 text-muted-foreground">
            Browse, filter and enroll in courses taught by expert instructors.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 w-full lg:w-auto justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSort("createdAt")}
            className={sort === "createdAt" ? "bg-indigo-600 text-white" : ""}
          >
            Newest
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSort("price")}
            className={sort === "price" ? "bg-indigo-600 text-white" : ""}
          >
            Price
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSort("title")}
            className={sort === "title" ? "bg-indigo-600 text-white" : ""}
          >
            Title
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center mb-6 border-b pb-4">
        <div className="relative flex-1 md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setMeta((p) => ({ ...p, page: 1 }));
            }}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Badge
            variant={category ? "secondary" : "outline"}
            onClick={() => setCategory("")}
            className="cursor-pointer"
          >
            All Categories
          </Badge>
          {["Web Development", "Data Science", "Design", "Business", "Marketing"].map((c) => (
            <Badge
              key={c}
              variant={category === c ? "secondary" : "outline"}
              onClick={() => {
                setCategory(c);
                setMeta((p) => ({ ...p, page: 1 }));
              }}
              className="cursor-pointer"
            >
              {c}
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Badge variant={level ? "secondary" : "outline"} onClick={() => setLevel("")} className="cursor-pointer">
            All Levels
          </Badge>
          {LEVELS.map((l) => (
            <Badge
              key={l}
              variant={level === l ? "secondary" : "outline"}
              onClick={() => {
                setLevel(l);
                setMeta((p) => ({ ...p, page: 1 }));
              }}
              className="cursor-pointer capitalize"
            >
              {l}
            </Badge>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-96 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2 animate-pulse">
            <div className="w-24 h-24 rounded-full bg-muted" />
            <p className="text-muted-foreground">Loading courses...</p>
          </div>
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground">No courses found.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {((meta.page - 1) * meta.limit) + 1} to{" "}
              {Math.min(meta.page * meta.limit, meta.total)} of {meta.total} results
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={meta.page === 1}
                onClick={() => setMeta((p) => ({ ...p, page: p.page - 1 }))}
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </Button>
              <span className="text-sm px-3 py-2 border rounded">
                Page {meta.page} of {meta.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={meta.page >= meta.totalPages}
                onClick={() => setMeta((p) => ({ ...p, page: p.page + 1 }))}
              >
                Next <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
