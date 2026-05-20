import { Smartphone, Music, Sparkles } from "lucide-react";

const steps = [
  { icon: Smartphone, title: "Open the app", desc: "Launch Humdinger and pick a session that fits your mood — 2, 5, or 10 minutes." },
  { icon: Music, title: "Hum along", desc: "Follow gentle audio cues and visual breath guides. No experience required." },
  { icon: Sparkles, title: "Feel the shift", desc: "Notice clearer breath, lighter mood, and a calmer body — every single time." },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-28 px-6 gradient-soft overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">How it works</p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            Three steps to a <span className="text-gradient">better breath.</span>
          </h2>
        </div>

        <div className="relative grid md:grid-cols-3 gap-8">
          {/* connector */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5">
            <div className="w-full h-full gradient-primary opacity-40" />
          </div>

          {steps.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="relative">
              <div className="glass rounded-3xl p-8 shadow-card text-center">
                <div className="relative mx-auto w-24 h-24 mb-6">
                  <div className="absolute inset-0 rounded-full animate-breathe" style={{ background: "var(--gradient-glow)" }} />
                  <div className="relative w-24 h-24 rounded-full gradient-primary flex items-center justify-center shadow-glow">
                    <Icon className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-background border-2 border-primary flex items-center justify-center text-sm font-bold text-primary">
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
