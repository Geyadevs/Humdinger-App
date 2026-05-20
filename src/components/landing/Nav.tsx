import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-soft" : ""
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <img src={logo} alt="Humdinger logo" width={36} height={36} className="w-9 h-9 rounded-2xl shadow-glow" />
          <span className="font-display font-bold text-lg">Humdinger</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#benefits" className="hover:text-foreground transition">Benefits</a>
          <a href="#how" className="hover:text-foreground transition">How it works</a>
          <a href="#science" className="hover:text-foreground transition">Science</a>
          <a href="#features" className="hover:text-foreground transition">Features</a>
        </div>
        <a
          href="https://apps.apple.com/ph/app/humming-scheduler/id1556826578"
          target="_blank" rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground gradient-primary shadow-glow hover:scale-105 transition-transform"
        >
          Download
        </a>
      </nav>
    </header>
  );
}
