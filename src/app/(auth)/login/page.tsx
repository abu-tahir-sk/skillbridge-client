"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

function getRoleDashboard(role?: string) {
  if (role === "ADMIN") return "/admin/dashboard";
  if (role === "INSTRUCTOR") return "/instructor/dashboard";
  return "/student/dashboard";
}

export default function LoginPage() {
  const router = useRouter();
  const { login, googleLogin } = useAuth();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  const redirectAfterLogin = (role?: string) => {
    const callbackUrl =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("callbackUrl")
        : null;
    router.push(callbackUrl || getRoleDashboard(role));
    router.refresh();
  };

  const onSubmit = async (data: z.infer<typeof schema>) => {
    setError("");
    setSubmitting(true);
    try {
      const res = await login(data.email, data.password);
      redirectAfterLogin(res?.user?.role);
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) {
      setError(
        "Google Sign-In is ready on the backend (/api/auth/google). Set NEXT_PUBLIC_GOOGLE_CLIENT_ID in your .env.local to enable the Google popup."
      );
      return;
    }

    const google = (window as any).google;
    if (!google?.accounts?.id) {
      setError("Google Identity script is still loading. Please try again in a moment.");
      return;
    }

    google.accounts.id.initialize({
      client_id: clientId,
      callback: async (response: { credential: string }) => {
        try {
          setSubmitting(true);
          const payload = JSON.parse(atob(response.credential.split(".")[1]));
          const res = await googleLogin(response.credential, payload.email, payload.name);
          redirectAfterLogin(res?.user?.role);
        } catch (err: any) {
          setError(err.response?.data?.message || "Google sign-in failed.");
        } finally {
          setSubmitting(false);
        }
      },
    });
    google.accounts.id.prompt();
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-180px)] max-w-5xl items-center gap-10 py-6 lg:grid-cols-12">
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" />
      {/* Left: Editorial context */}
      <div className="hidden space-y-6 lg:col-span-6 lg:block">
        <span className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          SkillBridge Member Access
        </span>
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-foreground">
          Pick up right where you left off.
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Sign in to access your role-specific workspace — whether you are taking lessons as a
          student, publishing courses as an instructor, or overseeing platform operations.
        </p>
        <div className="space-y-3 border-t border-border pt-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <span>HttpOnly JWT authentication with role-based access control</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <span>Automatic redirect to your intended course or dashboard</span>
          </div>
        </div>
      </div>

      {/* Right: Form Card */}
      <div className="lg:col-span-6">
        <div className="editorial-card mx-auto w-full max-w-md p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold tracking-tight text-foreground">Sign in</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Enter your credentials to continue to SkillBridge.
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
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register("password")}
                className={errors.password ? "border-destructive" : ""}
              />
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Signing in..." : "Sign in"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center font-mono text-[11px] uppercase">
              <span className="bg-card px-2.5 text-muted-foreground">Or</span>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={handleGoogleSignIn}
            disabled={submitting}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
              />
            </svg>
            Continue with Google
          </Button>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            New to SkillBridge?{" "}
            <Link href="/register" className="font-semibold text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
