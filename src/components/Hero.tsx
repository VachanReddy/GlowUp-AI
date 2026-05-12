"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent-blue/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-purple/20 rounded-full blur-[120px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center text-center px-6 max-w-4xl"
      >
        <div className="flex items-center gap-2 px-3 py-1 rounded-full glass border-white/10 text-xs font-semibold text-accent-blue mb-8">
          <Star className="w-3 h-3 fill-current" />
          <span>The #1 AI Career Companion</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
          Give your career the <br />
          <span className="text-gradient">Ultimate Glow-Up</span>
        </h1>

        <p className="text-lg md:text-xl text-foreground/60 mb-10 max-w-2xl leading-relaxed">
          The premium AI suite to rewrite your resume, fix your LinkedIn bio, and build your personal brand. Stop being ignored—start getting hired.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link href="/login" className="glow bg-accent-blue hover:bg-accent-blue/90 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all group">
            Start Your Glow-Up
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/login" className="glass hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold text-lg transition-all text-center">
            View Templates
          </Link>
        </div>

        {/* Social Proof */}
        <div className="mt-16 flex flex-col items-center gap-4">
          <p className="text-sm font-medium text-foreground/40 uppercase tracking-widest">Trusted by builders at</p>
          <div className="flex flex-wrap justify-center gap-8 opacity-30 grayscale contrast-125">
             <span className="font-bold text-xl">Vercel</span>
             <span className="font-bold text-xl">Linear</span>
             <span className="font-bold text-xl">Apple</span>
             <span className="font-bold text-xl">Stripe</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
