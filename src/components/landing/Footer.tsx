import { Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

const socials = [
  { Icon: Instagram, href: "https://www.instagram.com/b.e.s.t.health1", label: "Instagram" },
  { Icon: Facebook, href: "https://www.facebook.com/beinghealthyandhappyforever", label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-14 px-6">
      <div className="mx-auto max-w-7xl grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Humdinger logo" width={36} height={36} className="w-9 h-9 rounded-2xl shadow-glow" />
            <span className="font-display font-bold text-lg">Humdinger</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm">
            Humming Scheduler — the science-backed wellness app for better breath,
            mood, and mindfulness.
          </p>
          <div className="flex gap-3 mt-5">
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-10 h-10 rounded-full glass-pink flex items-center justify-center hover:scale-110 transition-transform">
                <Icon className="w-4 h-4 text-primary" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">App</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#features" className="hover:text-foreground">Features</a></li>
            <li><a href="#science" className="hover:text-foreground">Science</a></li>
            <li><a href="https://apps.apple.com/ph/app/humming-scheduler/id1556826578" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Download</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-foreground">Terms</a></li>
            <li><a href="#" className="hover:text-foreground">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl mt-12 pt-6 border-t border-border text-xs text-muted-foreground flex flex-wrap justify-between gap-3">
        <p>© {new Date().getFullYear()} Humdinger Wellness. All rights reserved.</p>
        <p>Made with a hum 💗</p>
      </div>
    </footer>
  );
}
