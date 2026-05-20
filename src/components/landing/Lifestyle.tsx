import lifestyle from "@/assets/lifestyle-collage.jpg";
import woman from "@/assets/lifestyle-woman.jpg";

export function Lifestyle() {
  return (
    <section className="relative py-28 px-6 gradient-soft overflow-hidden">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-5 gap-8 items-center">
        <div className="lg:col-span-2">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">A New Ritual</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Make humming your <span className="text-gradient">favorite part of the day.</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Morning light. A quiet moment. A gentle hum. Humdinger fits the calm
            corners of your life — and slowly transforms them.
          </p>
          <img
            src={woman}
            alt="Woman smiling while humming"
            loading="lazy"
            width={1024}
            height={1280}
            className="mt-8 rounded-3xl shadow-glow w-full max-w-md"
          />
        </div>
        <div className="lg:col-span-3">
          <img
            src={lifestyle}
            alt="People practicing morning wellness routines"
            loading="lazy"
            width={1600}
            height={1024}
            className="rounded-3xl shadow-glow w-full"
          />
        </div>
      </div>
    </section>
  );
}
