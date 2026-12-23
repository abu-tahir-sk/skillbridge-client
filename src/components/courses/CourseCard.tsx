"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Course } from "@/types";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Star, Users, ArrowUpRight } from "lucide-react";

function getRating(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 1000;
  }
  return (4.5 + (hash % 5) / 10).toFixed(1);
}

export function CourseCard({ course }: { course: Course }) {
  const rating = course.id ? getRating(String(course.id)) : "4.7";
  const instructorName = course.instructor?.name || "SkillBridge Faculty";

  return (
    <Link
      href={`/courses/${course.id}`}
      className="editorial-card-hover group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-secondary">
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <BookOpen className="h-9 w-9 opacity-40" />
          </div>
        )}
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <Badge variant="outline" className="bg-background/90 backdrop-blur-sm">
            {course.category}
          </Badge>
        </div>
        <div className="absolute right-3 top-3">
          <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm uppercase">
            {course.level}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[11px] text-muted-foreground">
          By {instructorName}
        </p>

        <h3 className="mt-1.5 line-clamp-2 text-base font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
          {course.title}
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {course.description}
        </p>

        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            <span className="font-semibold text-foreground">{rating}</span>
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Users className="h-3.5 w-3.5" />
            {course._count?.enrollments ?? 0} enrolled
          </span>
          {typeof course._count?.lessons === "number" && (
            <span className="inline-flex items-center gap-1 tabular-nums">
              <BookOpen className="h-3.5 w-3.5" />
              {course._count.lessons} lessons
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-secondary/35 px-4 py-3">
        <span className="font-mono text-base font-bold tabular-nums text-foreground">
          {Number(course.price) === 0 ? "Free" : formatPrice(course.price)}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-transform group-hover:translate-x-0.5">
          View syllabus
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
