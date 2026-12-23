"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/services/api";
import type { Course } from "@/types";
import { CourseCard } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  Code2,
  BarChart3,
  Palette,
  Briefcase,
  Megaphone,
  Terminal,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
  Award,
  Clock,
  Users,
} from "lucide-react";

const categories = [
  { name: "Web Development", count: "24 courses", icon: Code2 },
  { name: "Data Science", count: "18 courses", icon: BarChart3 },
  { name: "Design", count: "15 courses", icon: Palette },
  { name: "Business", count: "20 courses", icon: Briefcase },
  { name: "Marketing", count: "12 courses", icon: Megaphone },
  { name: "Programming", count: "30 courses", icon: Terminal },
];

const fallbackCourses: Course[] = [
  {
    id: "1",
    title: "Complete React & Next.js Architecture",
    description: "Build production web applications with React Server Components, TypeScript, and clean state patterns.",
    price: 49.99,
    category: "Web Development",
    level: "BEGINNER",
    status: "PUBLISHED",
    instructorId: "inst-1",
    instructor: { id: "inst-1", name: "Arif Rahman", email: "arif@skillbridge.dev" },
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
    _count: { enrollments: 1240, lessons: 28, reviews: 142 },
  },
  {
    id: "2",
    title: "Interface & Design Systems in Figma",
    description: "Craft typographic hierarchy, accessible color tokens, and scalable component libraries from scratch.",
    price: 39.99,
    category: "Design",
    level: "BEGINNER",
    status: "PUBLISHED",
    instructorId: "inst-2",
    instructor: { id: "inst-2", name: "Nadia Chowdhury", email: "nadia@skillbridge.dev" },
    thumbnail: "https://images.unsplash.com/photo-1586710688319-f1e63e9836c0?w=800&auto=format&fit=crop",
    _count: { enrollments: 890, lessons: 22, reviews: 96 },
  },
  {
    id: "3",
    title: "Applied Data Science with Python",
    description: "Analyze real datasets with Pandas, SQL, and scikit-learn to make defensible product decisions.",
    price: 59.99,
    category: "Data Science",
    level: "INTERMEDIATE",
    status: "PUBLISHED",
    instructorId: "inst-3",
    instructor: { id: "inst-3", name: "Tariq Hasan", email: "tariq@skillbridge.dev" },
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
    _count: { enrollments: 650, lessons: 34, reviews: 78 },
  },
  {
    id: "4",
    title: "Growth & Performance Marketing",
    description: "Structured acquisition loops, SEO architecture, and attribution modeling for modern products.",
    price: 29.99,
    category: "Marketing",
    level: "BEGINNER",
    status: "PUBLISHED",
    instructorId: "inst-4",
    instructor: { id: "inst-4", name: "Samira Khan", email: "samira@skillbridge.dev" },
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afc6838a9633?w=800&auto=format&fit=crop",
    _count: { enrollments: 430, lessons: 18, reviews: 54 },
  },
];

const pillars = [
  {
    step: "01",
    icon: Award,
    title: "Practitioner-led curriculum",
    desc: "Every course is authored by working engineers, designers, and analysts — never recycled slide decks.",
  },
  {
    step: "02",
    icon: BookOpen,
    title: "Structured, self-paced modules",
    desc: "Follow clear lesson sequences with video walkthroughs, written notes, and lifetime access to updates.",
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Verified enrollment & checkout",
    desc: "Transparent pricing with Stripe-secured checkout and instant access to your dedicated learning room.",
  },
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [featured, setFeatured] = useState<Course[]>(fallbackCourses);
  const router = useRouter();

  useEffect(() => {
    api
      .get("/api/courses", { params: { limit: 4, sort: "createdAt" } })
      .then((res) => {
        if (Array.isArray(res.data?.data) && res.data.data.length > 0) {
          setFeatured(res.data.data);
        }
      })
      .catch(() => {
        // Keep curated fallback courses when API is offline
      });
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(search.trim() ? `/courses?search=${encodeURIComponent(search.trim())}` : "/courses");
  };

  return (
    <div className="space-y-20 pb-12">
      {/* Asymmetric Editorial Hero */}
      <section className="grid items-center gap-10 border-b border-border pb-14 pt-4 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>Cohort &amp; Self-Paced Academy</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Learn practical craft,{" "}
            <span className="italic text-primary">taught by people who build.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            SkillBridge connects ambitious learners with vetted instructors across software
            engineering, interface design, data science, and modern business.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-8 flex max-w-xl items-center gap-2 rounded-xl border border-border bg-card p-1.5 shadow-card focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15"
          >
            <Search className="ml-3 h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              placeholder="Search React, Figma, Python, Marketing..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button type="submit" size="sm" className="shrink-0 px-4">
              Explore
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </form>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              10,000+ active learners
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              150+ structured courses
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              Lifetime lesson access
            </span>
          </div>
        </div>

        {/* Right: Curated Editorial Feature Card */}
        <div className="lg:col-span-5">
          <div className="editorial-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-5 py-3">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Featured Syllabus
              </span>
              <Badge variant="default">Most Enrolled</Badge>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-accent">Web Development</p>
                  <h2 className="mt-1 text-xl font-bold tracking-tight text-foreground">
                    {featured[0]?.title}
                  </h2>
                </div>
                <span className="font-mono text-lg font-bold tabular-nums text-primary">
                  ${Number(featured[0]?.price ?? 49.99).toFixed(2)}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                {featured[0]?.description}
              </p>

              <div className="mt-5 space-y-2 border-t border-border pt-4">
                {[
                  "01 · Component architecture & TypeScript foundations",
                  "02 · Server-side data fetching, auth & JWT flows",
                  "03 · Production deployment & Stripe checkout",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-lg bg-secondary/40 px-3 py-2 font-mono text-xs text-foreground/85"
                  >
                    <span>{item}</span>
                    <Clock className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between pt-1">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Users className="h-3.5 w-3.5 text-primary" />
                  <span className="tabular-nums">
                    {featured[0]?._count?.enrollments ?? 1240} students enrolled
                  </span>
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link href={featured[0]?.id ? `/courses/${featured[0].id}` : "/courses"}>
                    Inspect course
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Discipline */}
      <section>
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Disciplines
            </p>
            <h2 className="mt-1 font-serif text-3xl tracking-tight text-foreground">
              Browse by subject
            </h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View full catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/courses?category=${encodeURIComponent(cat.name)}`}
              className="editorial-card-hover group flex flex-col justify-between p-4"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <cat.icon className="h-4 w-4" />
              </div>
              <div className="mt-4">
                <p className="text-sm font-semibold text-foreground">{cat.name}</p>
                <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">{cat.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section>
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Curated Selection
            </p>
            <h2 className="mt-1 font-serif text-3xl tracking-tight text-foreground">
              Popular courses this week
            </h2>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/courses">
              All courses
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Why SkillBridge */}
      <section className="rounded-2xl border border-border bg-card p-6 sm:p-10">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Methodology
          </p>
          <h2 className="mt-1 font-serif text-3xl tracking-tight text-foreground">
            Designed for focused, distraction-free learning.
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.step} className="border-t border-border pt-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-accent">{p.step}</span>
                <p.icon className="h-4 w-4 text-primary" />
              </div>
              <h3 className="mt-3 text-base font-bold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instructor CTA */}
      <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-primary/25 bg-primary px-6 py-10 text-primary-foreground sm:px-10 md:flex-row md:items-center">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-wider text-primary-foreground/75">
            For Instructors
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight">
            Share your expertise. Build a sustainable teaching practice.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
            Publish structured video courses, manage your syllabus, and track student enrollments
            and earnings from one dedicated studio.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button asChild variant="secondary" size="lg">
            <Link href="/register?role=INSTRUCTOR">
              Apply as Instructor
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <Link href="/courses">Browse Catalog</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
