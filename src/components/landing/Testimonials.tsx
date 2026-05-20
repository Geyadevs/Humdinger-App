const reviews = [
  { name: "Maya R.", role: "Yoga teacher", quote: "I hum for 5 minutes every morning. My head is clearer and my mood lifts before coffee." },
  { name: "James K.", role: "Software engineer", quote: "Finally found something that calms my anxiety in seconds. The streaks keep me going." },
  { name: "Sara L.", role: "New mom", quote: "Chronic sinus issues — gone. I sleep better and feel lighter. This app is magic." },
  { name: "Devon P.", role: "Marathon runner", quote: "I use it before long runs. My breathing is deeper and my recovery is faster." },
];

export function Testimonials() {
  return (
    <section className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Real Stories</p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            Hummers who <span className="text-gradient">transformed.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <div key={r.name} className="glass-pink rounded-3xl p-8 shadow-card hover:shadow-glow transition-all duration-500">
              <div className="text-primary text-2xl mb-3">★★★★★</div>
              <p className="text-lg leading-relaxed mb-6">"{r.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-sm text-muted-foreground">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { k: "4.9★", v: "App Store rating" },
            { k: "50k+", v: "Downloads" },
            { k: "12k+", v: "Daily hummers" },
            { k: "1.2M", v: "Sessions completed" },
          ].map(s => (
            <div key={s.v} className="rounded-2xl p-6 glass shadow-card">
              <div className="text-3xl sm:text-4xl font-bold text-gradient">{s.k}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
