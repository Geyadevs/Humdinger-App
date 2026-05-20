import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Benefits } from "@/components/landing/Benefits";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Science } from "@/components/landing/Science";
import { Features } from "@/components/landing/Features";
import { Testimonials } from "@/components/landing/Testimonials";
import { Lifestyle } from "@/components/landing/Lifestyle";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { StickyMobileCTA } from "@/components/landing/StickyMobileCTA";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Humdinger — Hum a Little. Feel a Lot Better." },
      { name: "description", content: "Guided humming sessions to enhance sinus ventilation, improve mood, reduce stress, and build mindful daily wellness habits." },
      { property: "og:title", content: "Humdinger — Humming Wellness App" },
      { property: "og:description", content: "Science-backed guided humming for better breath, mood, and mindfulness." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" },
    ],
  }),
});

function Index() {
  return (
    <main>
      <Nav />
      <Hero />
      <Benefits />
      <HowItWorks />
      <Science />
      <Features />
      <Testimonials />
      <Lifestyle />
      <FinalCTA />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
