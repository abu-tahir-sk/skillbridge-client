"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-input bg-muted/30 mt-auto py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
            SB
          </div>
          <span className="font-semibold">SkillBridge</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Learn. Teach. Grow. &copy; {new Date().getFullYear()} SkillBridge
        </p>
        <div className="flex gap-4">
          <a href="#" className="text-muted-foreground hover:text-indigo-600 transition">
            About
          </a>
          <a href="#" className="text-muted-foreground hover:text-indigo-600 transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
