import { Apple } from "lucide-react";
import { WaveBackground } from "./WaveBackground";

export function FinalCTA() {
  return (
    <section id="download" className="relative py-32 px-6 overflow-hidden gradient-primary">
      <WaveBackground />
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at center, oklch(1 0 0 / 0.3), transparent 60%)" }} />

      <div className="relative mx-auto max-w-4xl text-center text-primary-foreground">
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
          Start your day<br />with a smile.
        </h2>
        <p className="mt-6 text-lg sm:text-xl opacity-90 max-w-2xl mx-auto">
          Join thousands of happy hummers building healthier breath, calmer minds,
          and brighter mornings — one gentle hum at a time.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <a href="https://apps.apple.com/ph/app/humming-scheduler/id1556826578" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-foreground text-background px-7 py-4 font-semibold shadow-card hover:scale-105 transition-transform">
            <Apple className="w-5 h-5" />
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[10px] opacity-70">Download on the</span>
              <span className="text-sm">App Store</span>
            </span>
          </a>
          <a href="https://apps.apple.com/ph/app/humming-scheduler/id1556826578" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full glass px-7 py-4 font-semibold text-foreground hover:scale-105 transition-transform">
            Join the Wellness Movement
          </a>
        </div>
      </div>
    </section>
  );
}
