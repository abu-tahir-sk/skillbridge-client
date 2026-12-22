"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Course } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Star, Users, Clock } from "lucide-react";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="relative aspect-video overflow-hidden bg-muted">
        {course.thumbnail ? (
          <img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover" />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-muted-foreground">
            <Play className="h-8 w-8 opacity-50 group-hover:opacity-100 transition-opacity" />
          </div>
        )}
        <div className="absolute top-2 right-2 flex gap-1">
          <Badge variant="secondary">{course.category}</Badge>
          <Badge variant="outline">{course.level}</Badge>
        </div>
      </div>
      <CardHeader className="p-3">
        <CardTitle className="text-base font-semibold leading-tight line-clamp-2">
          {course.title}
        </CardTitle>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users className="h-3 w-3" />
            <span>{course._count?.enrollments ?? 0} students</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3 fill-yellow-400" />
            <span>{(Math.random() * 2 + 3).toFixed(1)}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-3 pt-0">
        <p className="text-xs text-muted-foreground line-clamp-2">{course.description}</p>
      </CardContent>
      <CardFooter className="p-3 border-t">
        <div className="flex items-center justify-between">
          <span className="font-bold text-indigo-600">{formatPrice(course.price)}</span>
          <Link
            href={`/courses/${course.id}`}
            className="text-xs font-medium text-indigo-600 hover:underline"
          >
            View details
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
