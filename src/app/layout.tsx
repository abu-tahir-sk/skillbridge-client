"use client";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
    },
  },
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <QueryClientProvider client={queryClient}>
      <html lang="en" className="h-full">
        <body className="h-full flex flex-col min-h-screen font-sans antialiased" style={{ fontFamily: inter.style.fontFamily }}>
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-6">{children}</main>
          <Footer />
          <Toaster position="top-right" richColors />
        </body>
      </html>
    </QueryClientProvider>
  );
}
