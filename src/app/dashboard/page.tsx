"use client";

import { useState, useEffect } from "react";
import { Sparkles, Copy, RefreshCw, LayoutDashboard, FileText, Link as LinkIcon, User, LogOut, Zap } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"resume" | "linkedin">("resume");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
  }, []);

  const handleProcess = async () => {
    if (!input) return;
    setIsLoading(true);
    try {
      const response = await fetch("/api/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          text: input, 
          type: activeTab === "resume" ? "resume" : "linkedin" 
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setOutput(data.text);
    } catch (error: any) {
      console.error(error);
      alert("Error: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    alert("Copied to clipboard!");
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground font-inter">
      {/* Sidebar */}
      <aside className="w-80 glass border-r border-white/10 flex flex-col p-8 m-4 rounded-[40px] shadow-2xl backdrop-blur-xl sticky top-4 h-[calc(100vh-2rem)]">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-10 h-10 bg-accent-blue rounded-2xl flex items-center justify-center shadow-lg shadow-accent-blue/30">
            <Zap className="text-white" size={24} fill="currentColor" />
          </div>
          <span className="text-2xl font-black tracking-tighter">GlowUp AI</span>
        </div>

        <nav className="flex flex-col gap-2">
          <SidebarItem 
            icon={<FileText size={20} />} 
            label="Resume Improver" 
            active={activeTab === "resume"} 
            onClick={() => setActiveTab("resume")}
          />
          <SidebarItem 
            icon={<LinkIcon size={20} />} 
            label="LinkedIn Glow-Up" 
            active={activeTab === "linkedin"} 
            onClick={() => setActiveTab("linkedin")}
          />
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10">
          <SidebarItem icon={<LogOut size={20} />} label="Sign Out" active={false} onClick={async () => { await supabase.auth.signOut(); router.push("/"); }} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 max-w-6xl mx-auto w-full">
        <header className="mb-8">
          <h1 className="text-5xl font-extrabold tracking-tight">
            {activeTab === "resume" ? "Resume Improver" : "LinkedIn Bio Glow-Up"}
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Input Area */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent-blue/60">Input Content</span>
              <button 
                onClick={() => setInput("")}
                className="text-xs font-bold text-foreground/20 hover:text-foreground transition-all uppercase tracking-widest"
              >
                Clear All
              </button>
            </div>
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={activeTab === "resume" ? "Paste your resume text here..." : "Tell us about your background, goals, and achievements..."}
              className="h-[700px] glass p-10 rounded-[40px] outline-none focus:border-accent-blue/50 transition-all resize-none text-base leading-relaxed"
            />
            <button 
              onClick={handleProcess}
              disabled={isLoading || !input}
              className="glow bg-accent-blue hover:bg-accent-blue/90 disabled:opacity-50 disabled:cursor-not-allowed text-white py-6 rounded-[30px] font-bold text-lg transition-all flex items-center justify-center gap-3"
            >
              {isLoading ? <RefreshCw className="animate-spin" size={24} /> : <Sparkles size={24} />}
              {isLoading ? "Generating Magic..." : "Generate Glow-Up"}
            </button>
          </div>

          {/* Output Area */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent-purple/60">Glow-Up Result</span>
              {output && (
                <button 
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 text-xs font-bold text-white/40 hover:text-white transition-all uppercase tracking-widest"
                >
                  <Copy size={16} />
                  Copy Result
                </button>
              )}
            </div>
            <div className="h-[700px] glass p-10 rounded-[40px] overflow-y-auto relative border border-white/5">
              {!output && !isLoading && (
                <div className="absolute inset-0 flex items-center justify-center text-foreground/10 italic text-lg font-medium px-20 text-center leading-relaxed">
                  The transformation of your professional presence will appear here...
                </div>
              )}
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-md rounded-[40px]">
                  <div className="w-16 h-16 border-4 border-accent-blue/10 border-t-accent-blue rounded-full animate-spin" />
                </div>
              )}
              <div className="whitespace-pre-wrap text-base leading-relaxed prose prose-invert max-w-none">
                {output}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full text-left font-medium ${active ? 'bg-accent-blue/10 text-accent-blue' : 'hover:bg-white/5 text-foreground/60 hover:text-foreground'}`}
    >
      {icon}
      {label}
    </button>
  );
}
