import { Bell, Calendar, TrendingUp, Flame, LineChart, Eye } from "lucide-react";

const features = [
  { icon: Bell, title: "Smart Reminders", desc: "Gentle nudges at the right moments of your day." },
  { icon: Calendar, title: "Session Scheduling", desc: "Plan humming rituals around your routine." },
  { icon: TrendingUp, title: "Progress Tracking", desc: "See how your practice grows over weeks and months." },
  { icon: Flame, title: "Daily Streaks", desc: "Build momentum with a streak that feels earned." },
  { icon: LineChart, title: "Wellness Insights", desc: "Personalized data on your mood, breath, and consistency." },
  { icon: Eye, title: "Distraction-free UI", desc: "A calm, minimal interface — no noise, no ads." },
];

export function Features() {
  return (
    <section id="features" className="relative py-28 px-6 gradient-soft">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">App Features</p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            Designed for <span className="text-gradient">consistent calm.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass rounded-3xl p-7 shadow-card hover:-translate-y-1 hover:shadow-glow transition-all duration-500">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-1.5">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
