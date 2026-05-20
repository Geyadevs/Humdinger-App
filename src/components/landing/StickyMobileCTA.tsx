import { Apple } from "lucide-react";

export function StickyMobileCTA() {
  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-40">
      <a
        href="https://apps.apple.com/ph/app/humming-scheduler/id1556826578"
        target="_blank" rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full rounded-full gradient-primary text-primary-foreground py-3.5 font-semibold shadow-glow"
      >
        <Apple className="w-5 h-5" />
        Download Humdinger
      </a>
    </div>
  );
}
