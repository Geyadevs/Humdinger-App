import { Wind, HeartPulse, Smile, Sun, Brain, Leaf } from "lucide-react";

const benefits = [
  { icon: Wind, title: "Enhances Sinus Ventilation", desc: "Humming increases nitric oxide production by up to 15x, opening nasal passages naturally." },
  { icon: HeartPulse, title: "Improves Breathing Comfort", desc: "Extend exhales, calm the nervous system, and breathe deeper throughout your day." },
  { icon: Smile, title: "Boosts Mood & Happiness", desc: "Vibration stimulates the vagus nerve, lifting your mood within minutes." },
  { icon: Sun, title: "Morning Positivity", desc: "Start every morning with a gentle ritual that primes you for a brighter day." },
  { icon: Brain, title: "Mindful Daily Habits", desc: "Guided sessions help you build consistency without overwhelming your routine." },
  { icon: Leaf, title: "Reduces Stress", desc: "A 2-minute hum can lower cortisol and pull you out of fight-or-flight mode." },
];

export function Benefits() {
  return (
    <section id="benefits" className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Why hum</p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            Tiny vibrations. <span className="text-gradient">Massive benefits.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Backed by research, designed for your daily life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="group relative rounded-3xl bg-card p-8 shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-1 border border-border/50"
            >
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(135deg, oklch(0.97 0.03 355 / 0.6), transparent)" }} />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-glow mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
