"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="glass flex items-center justify-between w-full max-w-5xl px-6 py-3 rounded-full">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <Sparkles className="w-6 h-6 text-accent-blue" />
          <span>GlowUp<span className="text-accent-purple">AI</span></span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/70">
          <Link href="/#features" className="hover:text-foreground transition-colors">Features</Link>
          <Link href="/#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          <Link href="/#faq" className="hover:text-foreground transition-colors">FAQ</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-accent-blue transition-colors">Login</Link>
          <Link href="/login" className="glow bg-accent-blue hover:bg-accent-blue/90 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
