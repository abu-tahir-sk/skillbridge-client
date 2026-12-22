"use client";

import Link from "next/link";
import { CourseCard } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";
import { Search, Play, Layers, ShieldCheck, GraduationCap, Star, MapPin } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { useState } from "react";

const categories = [
  { name: "Web Development", count: 24 },
  { name: "Data Science", count: 18 },
  { name: "Design", count: 15 },
  { name: "Business", count: 20 },
  { name: "Marketing", count: 12 },
  { name: "Programming", count: 30 },
];

const featuredCourses = [
  {
    id: "1",
    title: "Complete React Bootcamp 2024",
    description: "Master React from basics to advanced with hooks, context, and real projects.",
    price: 49.99,
    category: "Web Development",
    level: "Beginner",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
    _count: { enrollments: 1240 },
  },
  {
    id: "2",
    title: "UI/UX Design Masterclass",
    description: "Learn modern UI/UX design with Figma and build beautiful interfaces.",
    price: 39.99,
    category: "Design",
    level: "Beginner",
    thumbnail: "https://images.unsplash.com/photo-1586710688319-f1e63e9836c0?w=800&auto=format&fit=crop",
    _count: { enrollments: 890 },
  },
  {
    id: "3",
    title: "Data Science with Python",
    description: "Pandas, NumPy, Matplotlib and machine learning fundamentals.",
    price: 59.99,
    category: "Data Science",
    level: "Intermediate",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
    _count: { enrollments: 650 },
  },
  {
    id: "4",
    title: "Digital Marketing Strategy",
    description: "SEO, social media, email marketing and paid ads mastery.",
    price: 29.99,
    category: "Marketing",
    level: "Beginner",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afc6838a9633?w=800&auto=format&fit=crop",
    _count: { enrollments: 430 },
  },
];

const stats = [
  { value: "10k+", label: "Active Students" },
  { value: "150+", label: "Courses" },
  { value: "50+", label: "Expert Instructors" },
  { value: "4.8★", label: "Avg Rating" },
];

export default function HomePage() {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-12">
      {/* Navbar handled in layout; hero starts here */}
      <section className="pt-8">
        <div className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            Learn New Skills. <span className="text-indigo-600">Build Your Future.</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of students learning from expert instructors. Courses in
            development, design, data science, business and more.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <div className="flex w-full sm:w-auto items-center border border-input rounded-xl bg-background shadow-sm focus-within:ring-2 focus:ring-indigo-500/50">
              <Search className="h-5 w-5 text-muted-foreground ml-3" />
              <input
                className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-sm placeholder:text-muted-foreground"
                placeholder="Search courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button className="ml-auto px-4">Search</Button>
            </div>
          </div>
          <div className="mt-8 flex items-center justify-center gap-4 text-xs text-muted-foreground">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-1.5">
                <span className="font-semibold">{s.value}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search bar section already in hero; categories */}
      <section className="px-4">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Layers className="h-5 w-5 text-indigo-600" />
          Popular Categories
        </h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className="rounded-full border border-input px-4 py-1.5 text-sm font-medium transition hover:bg-accent"
            >
              {cat.name} <span className="text-muted-foreground ml-1">{cat.count}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Play className="h-5 w-5 text-indigo-600" />
            Featured Courses
          </h2>
          <Link href="/courses" className="text-sm text-indigo-600 hover:underline font-medium">
            View all courses
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course as any} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-12 bg-muted/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[ShieldCheck, GraduationCap, Star].map((Icon, i) => {
            const texts = [
              { t: "Verified Instructors", d: "Learn from industry experts with real-world experience." },
              { t: "Hands-on Projects", d: "Build portfolio projects while you learn." },
              { t: "Lifetime Access", d: "Enroll once and access course content forever." },
            ];
            return (
              <div key={i} className="flex flex-col items-center gap-4 text-center p-6 rounded-xl bg-card border border-input">
                <Icon className="h-10 w-10 text-indigo-600" />
                <h3 className="font-semibold">{texts[i].t}</h3>
                <p className="text-sm text-muted-foreground">{texts[i].d}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Become an Instructor CTA */}
      <section className="px-4">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 text-center text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-2">Become an Instructor</h2>
          <p className="text-indigo-100 mb-6">Share your knowledge and earn from your courses.</p>
          <Link href="/register?role=INSTRUCTOR">
            <Button className="bg-white text-indigo-600 hover:bg-indigo-50">Join as Instructor</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
