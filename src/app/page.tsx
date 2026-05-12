import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      
      {/* More sections will go here */}
      <section id="features" className="py-24 px-6 flex flex-col items-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Everything you need for a <br />
          <span className="text-gradient">Professional Presence</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
          <FeatureCard 
            title="Resume Improver"
            description="AI-powered rewriting that highlights your achievements using high-impact verbs."
            icon="📝"
          />
          <FeatureCard 
            title="LinkedIn Bio Glow-Up"
            description="Stand out to recruiters with a bio that feels human, professional, and ambitious."
            icon="🔗"
          />
          <FeatureCard 
            title="Portfolio Generator"
            description="Create personal brand text that sounds like a funded startup founder."
            icon="🚀"
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 flex flex-col items-center bg-white/5">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Simple, <span className="text-gradient">Transparent</span> Pricing
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
          <PricingCard 
            tier="Free"
            price="$0"
            features={["3 Resume Rewrites", "Basic LinkedIn Bio", "Community Support"]}
            buttonText="Get Started"
          />
          <PricingCard 
            tier="Pro"
            price="$19"
            features={["Unlimited Rewrites", "Premium Portfolios", "Priority AI Access", "PDF Downloads"]}
            highlighted={true}
            buttonText="Go Pro"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 flex flex-col items-center text-center">
        <div className="glass p-12 md:p-24 rounded-[40px] max-w-5xl w-full relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/20 rounded-full blur-[80px]" />
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready for your Glow-Up?</h2>
          <p className="text-xl text-foreground/60 mb-12 max-w-xl mx-auto">
            Join 5,000+ professionals who have leveled up their personal brand with GlowUp AI.
          </p>
          <Link href="/login" className="glow bg-accent-blue hover:bg-accent-blue/90 text-white px-10 py-5 rounded-full font-bold text-xl transition-all">
            Get Access Now
          </Link>
        </div>
      </section>

      <footer className="py-12 border-t border-white/10 text-center text-foreground/40 text-sm">
        © 2024 GlowUp AI. Built for the future of work.
      </footer>
    </main>
  );
}

function FeatureCard({ title, description, icon }: { title: string, description: string, icon: string }) {
  return (
    <div className="glass p-8 rounded-3xl flex flex-col gap-4 hover:border-accent-blue/50 transition-all group">
      <div className="text-4xl">{icon}</div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-foreground/60 leading-relaxed">{description}</p>
    </div>
  );
}

function PricingCard({ tier, price, features, highlighted = false, buttonText }: { tier: string, price: string, features: string[], highlighted?: boolean, buttonText: string }) {
  return (
    <div className={`p-10 rounded-[32px] flex flex-col gap-6 border transition-all ${highlighted ? 'bg-accent-blue border-accent-blue glow scale-105' : 'glass border-white/10 hover:border-white/20'}`}>
      <div className="flex flex-col">
        <span className={`text-sm font-bold uppercase tracking-widest ${highlighted ? 'text-white/70' : 'text-accent-blue'}`}>{tier}</span>
        <span className="text-4xl font-bold mt-2">{price}<span className="text-lg opacity-60">/mo</span></span>
      </div>
      <ul className="flex flex-col gap-4 my-4">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-3 text-sm font-medium">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${highlighted ? 'bg-white text-accent-blue' : 'bg-accent-blue/20 text-accent-blue'}`}>✓</div>
            {f}
          </li>
        ))}
      </ul>
      <Link href="/login" className={`w-full py-4 rounded-full font-bold transition-all text-center ${highlighted ? 'bg-white text-accent-blue hover:bg-white/90' : 'bg-white/10 hover:bg-white/20'}`}>
        {buttonText}
      </Link>
    </div>
  );
}
