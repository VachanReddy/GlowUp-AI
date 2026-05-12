"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      router.push("/dashboard");
    }
    setIsLoading(false);
  };

  const handleSignUp = async () => {
    setIsLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Check your email for the confirmation link!");
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent-blue/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-purple/10 rounded-full blur-[120px] -z-10" />

      <div className="glass w-full max-w-md p-10 rounded-[40px] flex flex-col items-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tight mb-8">
          <Sparkles className="w-8 h-8 text-accent-blue" />
          <span>GlowUp<span className="text-accent-purple">AI</span></span>
        </Link>

        <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
        <p className="text-foreground/40 text-sm mb-10">Enter your details to continue your journey.</p>

        <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-4">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="glass px-6 py-4 rounded-2xl outline-none focus:border-accent-blue/50 transition-all text-sm"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-4">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="glass px-6 py-4 rounded-2xl outline-none focus:border-accent-blue/50 transition-all text-sm"
            />
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="glow bg-accent-blue hover:bg-accent-blue/90 text-white py-4 rounded-2xl font-bold mt-4 transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Login"}
            {!isLoading && <ArrowRight size={20} />}
          </button>
        </form>

        <div className="mt-8 flex flex-col items-center gap-4">
          <button 
            onClick={handleSignUp}
            className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
          >
            Don't have an account? <span className="text-accent-blue">Sign Up</span>
          </button>
        </div>
      </div>
    </div>
  );
}
