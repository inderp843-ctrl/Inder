import { SKILLS } from '../data/portfolio';

const MARQUEE_ITEMS = SKILLS.map((skill) => skill.name);

export function MarqueeStrip() {
  return (
    <div
      aria-hidden="true"
      className="no-print relative z-20 overflow-hidden border-y border-light-outline-variant bg-light-surface-container-lowest/60 py-3.5 backdrop-blur-md"
    >
      <div className="animate-marquee items-center gap-8 whitespace-nowrap font-label text-xs font-semibold tracking-wider text-light-on-surface-variant">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
          <span key={`${item}-${index}`} className="inline-flex items-center gap-8">
            <span className="transition-colors hover:text-light-secondary">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-light-secondary/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
