"use client";

import { useState, useEffect, useCallback } from "react";
import { CourseCard } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  AlertCircle,
  BookOpen,
} from "lucide-react";
import api from "@/services/api";
import type { Course } from "@/types";

const CATEGORIES = [
  "All",
  "Web Development",
  "Data Science",
  "Design",
  "Business",
  "Marketing",
  "Programming",
];

const LEVELS = ["BEGINNER", "INTERMEDIATE", "ADVANCED"];

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 8, totalPages: 0 });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [sort, setSort] = useState("createdAt");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const q = sp.get("search");
    const cat = sp.get("category");
    const lvl = sp.get("level");
    if (q) setSearch(q);
    if (cat) setCategory(cat);
    if (lvl) setLevel(lvl.toUpperCase());
  }, []);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params: Record<string, string> = {
        page: String(meta.page),
        limit: String(meta.limit),
        sort,
      };
      if (search.trim()) params.search = search.trim();
      if (category) params.category = category;
      if (level) params.level = level;

      const res = await api.get("/api/courses", { params });
      setCourses(res.data.data || []);
      if (res.data.meta) {
        setMeta((prev) => ({ ...prev, ...res.data.meta }));
      }
    } catch {
      setError("Could not load courses from the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [search, category, level, sort, meta.page, meta.limit]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setLevel("");
    setSort("createdAt");
    setMeta((p) => ({ ...p, page: 1 }));
  };

  const hasActiveFilters = Boolean(search || category || level || sort !== "createdAt");

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Course Catalog
          </p>
          <h1 className="mt-1 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            Explore all courses
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Server-side search, category filtering, level sorting, and paginated results.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">Sort by:</span>
          {[
            { value: "createdAt", label: "Newest" },
            { value: "price", label: "Price" },
            { value: "title", label: "Title" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                setSort(opt.value);
                setMeta((p) => ({ ...p, page: 1 }));
              }}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                sort === opt.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by course title or topic..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setMeta((p) => ({ ...p, page: 1 }));
              }}
              className="bg-card pl-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by level"
              value={level}
              onChange={(e) => {
                setLevel(e.target.value);
                setMeta((p) => ({ ...p, page: 1 }));
              }}
              className="h-10 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground outline-none focus:border-primary"
            >
              <option value="">All Levels</option>
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl.charAt(0) + lvl.slice(1).toLowerCase()}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = (cat === "All" && !category) || category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat === "All" ? "" : cat);
                  setMeta((p) => ({ ...p, page: 1 }));
                }}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary/10 text-primary font-semibold"
                    : "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="editorial-card overflow-hidden animate-pulse">
              <div className="aspect-[16/10] bg-secondary" />
              <div className="space-y-3 p-4">
                <div className="h-3 w-20 rounded bg-secondary" />
                <div className="h-4 w-3/4 rounded bg-secondary" />
                <div className="h-3 w-full rounded bg-secondary" />
                <div className="h-3 w-1/2 rounded bg-secondary" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="editorial-card flex flex-col items-center justify-center px-6 py-16 text-center">
          <AlertCircle className="h-9 w-9 text-destructive" />
          <h3 className="mt-3 text-base font-semibold text-foreground">Unable to load courses</h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">{error}</p>
          <Button variant="outline" size="sm" className="mt-5" onClick={fetchCourses}>
            Try again
          </Button>
        </div>
      ) : courses.length === 0 ? (
        <div className="editorial-card flex flex-col items-center justify-center px-6 py-16 text-center">
          <BookOpen className="h-9 w-9 text-muted-foreground/60" />
          <h3 className="mt-3 text-base font-semibold text-foreground">No matching courses</h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Try adjusting your search query or clearing the active category and level filters.
          </p>
          {hasActiveFilters && (
            <Button variant="outline" size="sm" className="mt-5" onClick={resetFilters}>
              Clear all filters
            </Button>
          )}
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
            <span>
              Showing {courses.length} of {meta.total || courses.length} courses
            </span>
            {meta.totalPages > 1 && (
              <span>
                Page {meta.page} of {meta.totalPages}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {meta.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <Button
                variant="outline"
                size="sm"
                disabled={meta.page <= 1}
                onClick={() => setMeta((p) => ({ ...p, page: p.page - 1 }))}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <span className="px-3 font-mono text-xs text-muted-foreground tabular-nums">
                {meta.page} / {meta.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={meta.page >= meta.totalPages}
                onClick={() => setMeta((p) => ({ ...p, page: p.page + 1 }))}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
