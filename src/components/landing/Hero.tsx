import heroPhone from "@/assets/hero-phone.jpg";
import { WaveBackground } from "./WaveBackground";
import { Apple, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden gradient-hero pt-28 pb-20">
      <WaveBackground />

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full glass-pink px-4 py-1.5 text-xs font-medium text-primary mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Science-backed wellness in your pocket
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
            Hum a Little.<br />
            <span className="text-gradient">Feel a Lot Better.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            Enhance sinus ventilation, improve your mood, and build a healthier daily
            routine through guided humming sessions designed by wellness experts.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://apps.apple.com/ph/app/humming-scheduler/id1556826578"
              target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground text-background px-6 py-3.5 font-semibold shadow-card hover:scale-105 transition-transform"
            >
              <Apple className="w-5 h-5" />
              <span className="flex flex-col items-start leading-tight">
                <span className="text-[10px] opacity-70">Download on the</span>
                <span className="text-sm">App Store</span>
              </span>
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full glass-pink px-6 py-3.5 font-semibold text-foreground hover:scale-105 transition-transform"
            >
              Start Your Wellness Journey →
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[0,1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-background gradient-primary" style={{ opacity: 0.5 + i*0.15 }} />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-foreground font-semibold">
                <span>★★★★★</span> <span>4.9</span>
              </div>
              <div className="text-xs">Loved by 12,000+ hummers</div>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[420px] h-[420px] rounded-full animate-breathe" style={{ background: "var(--gradient-glow)" }} />
          </div>
          {[1,2,3].map(i => (
            <div
              key={i}
              className="absolute rounded-full border border-primary/30 animate-pulse-glow"
              style={{
                width: `${280 + i*100}px`,
                height: `${280 + i*100}px`,
                animationDelay: `${i*0.6}s`,
              }}
            />
          ))}
          <img
            src={heroPhone}
            alt="Humdinger humming wellness app shown on iPhone"
            width={1024}
            height={1280}
            className="relative z-10 w-[300px] sm:w-[360px] rounded-[3rem] shadow-glow animate-float"
          />
        </div>
      </div>
    </section>
  );
}
