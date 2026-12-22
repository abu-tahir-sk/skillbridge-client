"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Course } from "@/types";
import { Card, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Star, Users, ArrowRight } from "lucide-react";

// Deterministic rating seeded from the course id so SSR and client match.
function getRating(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 1000;
  }
  return (4.4 + (hash % 6) / 10).toFixed(1);
}

export function CourseCard({ course }: { course: Course }) {
  const rating = course.id ? getRating(String(course.id)) : "4.5";

  return (
    <Card className="surface-hover group flex h-full flex-col overflow-hidden border-border/80 bg-card">
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-fuchsia-500/15">
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-primary/60">
            <Play className="h-10 w-10 transition-transform duration-300 group-hover:scale-110" />
          </div>
        )}
        <div className="absolute left-3 top-3 flex gap-1.5">
          <Badge className="border-0 bg-black/60 text-white backdrop-blur">{course.category}</Badge>
        </div>
        <div className="absolute right-3 top-3">
          <Badge variant="outline" className="border-white/40 bg-white/80 text-slate-800 backdrop-blur">
            {course.level}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-base font-bold leading-snug tracking-tight transition-colors group-hover:text-primary">
          {course.title}
        </h3>

        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {course._count?.enrollments ?? 0} students
          </span>
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-foreground">{rating}</span>
          </span>
        </div>

        <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {course.description}
        </p>
      </div>

      <CardFooter className="mt-auto flex items-center justify-between border-t border-border/70 bg-muted/30 px-4 py-3">
        <span className="text-lg font-extrabold text-primary">{formatPrice(course.price)}</span>
        <Link
          href={`/courses/${course.id}`}
          className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition group-hover:bg-primary group-hover:text-primary-foreground"
        >
          View course
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardFooter>
    </Card>
  );
}
