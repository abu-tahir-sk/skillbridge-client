"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, ArrowRight, CheckCircle2, GraduationCap, Briefcase } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["STUDENT", "INSTRUCTOR"]).default("STUDENT"),
});

export default function RegisterPage() {
  const router = useRouter();
  const { register: reg } = useAuth();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { role: "STUDENT" },
  });

  const selectedRole = watch("role");

  useEffect(() => {
    const role = new URLSearchParams(window.location.search).get("role");
    if (role === "INSTRUCTOR" || role === "STUDENT") {
      setValue("role", role);
    }
  }, [setValue]);

  const onSubmit = async (data: z.infer<typeof schema>) => {
    setError("");
    setSubmitting(true);
    try {
      await reg(data);
      router.push("/login");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-180px)] max-w-5xl items-center gap-10 py-6 lg:grid-cols-12">
      {/* Left: Editorial context */}
      <div className="hidden space-y-6 lg:col-span-6 lg:block">
        <span className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Join SkillBridge Academy
        </span>
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-foreground">
          Start learning or teaching with clarity.
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Choose your role below. Students get instant access to course catalogs, Stripe checkout,
          and dedicated lesson rooms. Instructors get a studio to publish courses and track earnings.
        </p>
        <div className="space-y-3 border-t border-border pt-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <span>Dedicated dashboard tailored to your role</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <span>Validated registration &amp; encrypted credentials</span>
          </div>
        </div>
      </div>

      {/* Right: Registration Card */}
      <div className="lg:col-span-6">
        <div className="editorial-card mx-auto w-full max-w-md p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold tracking-tight text-foreground">Create account</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Set up your SkillBridge profile in under a minute.
            </p>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label>I want to join as</Label>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { value: "STUDENT" as const, label: "Student", icon: GraduationCap },
                  { value: "INSTRUCTOR" as const, label: "Instructor", icon: Briefcase },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setValue("role", opt.value)}
                    className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${
                      selectedRole === opt.value
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <opt.icon className="h-4 w-4" />
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Jane Doe"
                {...register("name")}
                className={errors.name ? "border-destructive" : ""}
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="At least 6 characters"
                {...register("password")}
                className={errors.password ? "border-destructive" : ""}
              />
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Creating account..." : "Create account"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
