"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CourseCard } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";
import {
  Search,
  Play,
  Layers,
  ShieldCheck,
  GraduationCap,
  Star,
  Sparkles,
  ArrowRight,
  Users,
  Clock,
  Rocket,
  BadgeCheck,
} from "lucide-react";

const categories = [
  { name: "Web Development", count: 24, emoji: "💻", tint: "from-indigo-500/15 to-blue-500/15" },
  { name: "Data Science", count: 18, emoji: "📊", tint: "from-emerald-500/15 to-teal-500/15" },
  { name: "Design", count: 15, emoji: "🎨", tint: "from-pink-500/15 to-rose-500/15" },
  { name: "Business", count: 20, emoji: "📈", tint: "from-amber-500/15 to-orange-500/15" },
  { name: "Marketing", count: 12, emoji: "📣", tint: "from-violet-500/15 to-purple-500/15" },
  { name: "Programming", count: 30, emoji: "⚡", tint: "from-cyan-500/15 to-sky-500/15" },
];

const featuredCourses = [
  {
    id: "1",
    title: "Complete React Bootcamp 2024",
    description: "Master React from basics to advanced with hooks, context, and real projects.",
    price: 49.99,
    category: "Web Development",
    level: "Beginner",
    thumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
    _count: { enrollments: 1240 },
  },
  {
    id: "2",
    title: "UI/UX Design Masterclass",
    description: "Learn modern UI/UX design with Figma and build beautiful interfaces.",
    price: 39.99,
    category: "Design",
    level: "Beginner",
    thumbnail:
      "https://images.unsplash.com/photo-1586710688319-f1e63e9836c0?w=800&auto=format&fit=crop",
    _count: { enrollments: 890 },
  },
  {
    id: "3",
    title: "Data Science with Python",
    description: "Pandas, NumPy, Matplotlib and machine learning fundamentals.",
    price: 59.99,
    category: "Data Science",
    level: "Intermediate",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
    _count: { enrollments: 650 },
  },
  {
    id: "4",
    title: "Digital Marketing Strategy",
    description: "SEO, social media, email marketing and paid ads mastery.",
    price: 29.99,
    category: "Marketing",
    level: "Beginner",
    thumbnail:
      "https://images.unsplash.com/photo-1460925895917-afc6838a9633?w=800&auto=format&fit=crop",
    _count: { enrollments: 430 },
  },
];

const stats = [
  { value: "10k+", label: "Active Students", icon: Users },
  { value: "150+", label: "Expert-led Courses", icon: Play },
  { value: "50+", label: "Instructors", icon: GraduationCap },
  { value: "4.8★", label: "Average Rating", icon: Star },
];

const features = [
  {
    icon: BadgeCheck,
    title: "Verified Instructors",
    desc: "Learn from industry experts with real-world experience and proven results.",
    tint: "bg-indigo-500/10 text-indigo-600",
  },
  {
    icon: Rocket,
    title: "Hands-on Projects",
    desc: "Build portfolio-ready projects while you learn and apply skills immediately.",
    tint: "bg-violet-500/10 text-violet-600",
  },
  {
    icon: ShieldCheck,
    title: "Lifetime Access",
    desc: "Enroll once and revisit course content forever, on any device.",
    tint: "bg-emerald-500/10 text-emerald-600",
  },
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(search.trim() ? `/courses?search=${encodeURIComponent(search.trim())}` : "/courses");
  };

  return (
    <div className="space-y-20 pb-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/70 px-6 py-14 shadow-soft backdrop-blur sm:px-10 md:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            New courses added every week
          </span>

          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl">
            Learn New Skills.{" "}
            <span className="gradient-text">Build Your Future.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Join thousands of students learning from expert instructors. Explore courses in
            development, design, data science, business and more.
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-2xl border border-border bg-background p-2 shadow-soft focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20"
          >
            <Search className="ml-2 h-5 w-5 shrink-0 text-muted-foreground" />
            <input
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground"
              placeholder="What do you want to learn today?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button type="submit" className="gradient-primary shrink-0 px-5">
              Search
            </Button>
          </form>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-border/70 bg-card px-3 py-3 text-left shadow-sm"
              >
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <s.icon className="h-3.5 w-3.5 text-primary" />
                  <span>{s.label}</span>
                </div>
                <p className="mt-1 text-xl font-extrabold tracking-tight">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Layers className="h-5 w-5 text-primary" />
              Browse by Category
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Find the right course for you.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/courses?category=${encodeURIComponent(cat.name)}`}
              className={`group rounded-2xl border border-border/70 bg-gradient-to-br ${cat.tint} p-4 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg`}
            >
              <span className="text-2xl">{cat.emoji}</span>
              <p className="mt-3 font-semibold leading-tight">{cat.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{cat.count} courses</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Play className="h-5 w-5 text-primary" />
              Featured Courses
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Hand-picked courses to get you started.</p>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course as any} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section>
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Why learners choose <span className="gradient-text">SkillBridge</span>
          </h2>
          <p className="mt-2 text-muted-foreground">
            Everything you need to go from beginner to job-ready.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="surface-hover rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${f.tint}`}>
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instructor CTA */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-14 text-center text-white shadow-glow sm:px-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="relative mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
            <Clock className="h-3.5 w-3.5" />
            Teach on your own schedule
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">
            Share your knowledge. Earn income.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-indigo-100">
            Create engaging courses, reach students worldwide and get paid securely through Stripe.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register?role=INSTRUCTOR">
              <Button className="w-full bg-white text-indigo-700 shadow-lg hover:bg-indigo-50 sm:w-auto">
                <Sparkles className="mr-1.5 h-4 w-4" />
                Join as Instructor
              </Button>
            </Link>
            <Link href="/courses">
              <Button
                variant="outline"
                className="w-full border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
              >
                Explore Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
