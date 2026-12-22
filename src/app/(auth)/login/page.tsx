"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const router = useRouter();
  const callbackUrl =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("callbackUrl") ||
        "/student/dashboard"
      : "/student/dashboard";
  const { login, googleLogin, loading } = useAuth();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: z.infer<typeof schema>) => {
    setError("");
    try {
      await login(data.email, data.password);
      router.push(callbackUrl);
      router.refresh();
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-160px)] items-center justify-center px-4">
      <Card className="w-full max-w-md border-border/70 shadow-soft">
        <CardHeader className="items-center text-center">
          <span className="gradient-primary mb-2 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-glow">
            <Lock className="h-5 w-5" />
          </span>
          <CardTitle className="text-2xl font-extrabold tracking-tight">Welcome back</CardTitle>
          <CardDescription>Sign in to your SkillBridge account</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                className={errors.email ? "border-red-500" : ""}
              />
              {errors.email && (
                <p className="text-xs text-red-600">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register("password")}
                className={errors.password ? "border-red-500" : ""}
              />
              {errors.password && (
                <p className="text-xs text-red-600">{errors.password.message}</p>
              )}
            </div>
            <Button type="submit" className="gradient-primary w-full py-6 font-semibold shadow-glow hover:opacity-90" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/register" className="text-indigo-600 hover:underline font-medium">
              Create account
            </Link>
          </p>
          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-input" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
            <Button
              type="button"
              variant="outline"
              className="w-full mt-4"
              onClick={() => {
                // Placeholder: In production, redirect to Google OAuth
                alert("Google OAuth integration — configure GOOGLE_CLIENT_ID in backend .env");
              }}
              disabled={loading}
            >
              <Mail className="mr-2 h-4 w-4" /> Sign in with Google
            </Button>
          </div>
        </CardContent>
        <CardFooter className="text-center">
          <small className="text-muted-foreground">
            SkillBridge &copy; {new Date().getFullYear()}
          </small>
        </CardFooter>
      </Card>
    </div>
  );
}
