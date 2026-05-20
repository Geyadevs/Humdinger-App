import scienceImg from "@/assets/science-airflow.jpg";

const points = [
  { stat: "15×", title: "Nitric oxide increase", desc: "Humming dramatically boosts NO release in nasal passages, supporting sinus health." },
  { stat: "2 min", title: "To trigger relaxation", desc: "Just two minutes of humming activates the parasympathetic nervous system." },
  { stat: "85 Hz", title: "Optimal resonance", desc: "Low-frequency vibration stimulates the vagus nerve for calm and clarity." },
];

export function Science() {
  return (
    <section id="science" className="relative py-28 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -inset-10 rounded-full blur-3xl opacity-50" style={{ background: "var(--gradient-glow)" }} />
          <img
            src={scienceImg}
            alt="Diagram of humming airflow through sinuses"
            loading="lazy"
            width={1280}
            height={1024}
            className="relative rounded-3xl shadow-glow"
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">The Science</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Why a simple <span className="text-gradient">hum</span> does so much.
          </h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            Oscillating airflow, sinus resonance, and a primal relaxation response —
            all triggered by a sound you already make.
          </p>

          <div className="space-y-5">
            {points.map(p => (
              <div key={p.title} className="flex gap-5 p-5 rounded-2xl glass-pink">
                <div className="text-3xl font-bold text-gradient font-display min-w-[80px]">{p.stat}</div>
                <div>
                  <h3 className="font-bold mb-1">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
