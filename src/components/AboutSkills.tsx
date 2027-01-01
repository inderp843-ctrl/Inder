import { useState } from 'react';
import {
  BarChart3,
  CalendarDays,
  Code2,
  Compass,
  Globe,
  Megaphone,
  Mic,
  MousePointerClick,
  Network,
  Palette,
  Search,
  Share2,
  Sparkles,
  Store,
  Table2,
  TrendingUp,
  Video,
} from 'lucide-react';
import {
  FOCUS_HIGHLIGHTS,
  SKILLS,
  type FocusHighlight,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolio';
import { GlowCard } from './GlowCard';
import { Reveal } from './Reveal';

type FilterOption = 'all' | SkillCategory;

function FocusIcon({ icon }: { icon: FocusHighlight['icon'] }) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={cls} aria-hidden="true" />;
    case 'insights':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'store':
      return <Store className={cls} aria-hidden="true" />;
  }
}

function SkillIcon({ icon, category }: { icon: SkillItem['icon']; category: SkillCategory }) {
  const cls = `h-5 w-5 ${
    category === 'marketing' ? 'text-light-secondary' : 'text-light-primary'
  }`;
  switch (icon) {
    case 'search':
      return <Search className={cls} aria-hidden="true" />;
    case 'manage-search':
      return <Compass className={cls} aria-hidden="true" />;
    case 'share':
      return <Share2 className={cls} aria-hidden="true" />;
    case 'calendar':
      return <CalendarDays className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'mic':
      return <Mic className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'video':
      return <Video className={cls} aria-hidden="true" />;
    case 'hub':
      return <Network className={cls} aria-hidden="true" />;
    case 'analytics':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'ads':
      return <MousePointerClick className={cls} aria-hidden="true" />;
    case 'table':
      return <Table2 className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function AboutSkills() {
  const [filter, setFilter] = useState<FilterOption>('all');

  const marketingCount = SKILLS.filter((s) => s.category === 'marketing').length;
  const toolsCount = SKILLS.filter((s) => s.category === 'tools').length;
  const visibleSkills =
    filter === 'all' ? SKILLS : SKILLS.filter((s) => s.category === filter);

  const filterOptions: { id: FilterOption; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: SKILLS.length },
    { id: 'marketing', label: 'Marketing Skills', count: marketingCount },
    { id: 'tools', label: 'Tools', count: toolsCount },
  ];

  return (
    <>
      {/* About Me */}
      <section
        id="about"
        className="relative z-20 border-b border-light-outline-variant py-12 md:py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 md:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="flex flex-col gap-4 lg:col-span-6">
              <p className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                About Me
              </p>
              <h2 className="text-balance font-headline text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-light-primary md:text-[32px]">
                Building practical fluency in search, content, and digital
                strategy.
              </h2>
              <p className="max-w-[60ch] text-pretty font-body text-[17px] leading-[1.65] text-light-on-surface-variant">
                I am Inder Parihar, a second-year Bachelor of Business
                Administration (Digital Business) student at K.P.B. Hinduja
                College of Commerce × IIDE in Mumbai. My academic focus sits at
                the intersection of digital marketing, search engine
                optimization, content planning, brand research, and social media
                strategy.
              </p>
              <p className="max-w-[60ch] text-pretty font-body text-[15px] leading-[1.65] text-light-on-surface-variant">
                Through structured coursework and applied academic projects, I
                enjoy breaking down how brands attract attention, structure
                search-friendly content, and build lasting customer
                engagement—while keeping every decision grounded in research.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              {FOCUS_HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 70}>
                  <GlowCard className="h-full rounded-[14px] border border-light-outline-variant hover:-translate-y-1 hover:border-light-secondary/60">
                    <article className="relative z-10 flex h-full flex-col gap-3 p-6">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-light-secondary-container text-light-secondary">
                        <FocusIcon icon={item.icon} />
                      </div>
                      <h3 className="font-headline text-lg font-semibold leading-snug text-light-primary">
                        {item.title}
                      </h3>
                      <p className="font-body text-[14px] leading-[1.55] text-light-on-surface-variant">
                        {item.description}
                      </p>
                    </article>
                  </GlowCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills & Tools */}
      <section
        id="skills"
        className="relative z-20 border-b border-light-outline-variant bg-light-surface-container-low/55 py-12 md:py-16 lg:py-24"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 md:px-6">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex flex-col gap-1.5">
              <p className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                Capabilities
              </p>
              <h2 className="font-headline text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-light-primary md:text-[32px]">
                Technical Skills &amp; Tools
              </h2>
            </div>

            <div
              className="inline-flex w-fit flex-wrap items-center gap-1 rounded-[10px] border border-light-outline-variant bg-light-surface-container-low p-1"
              role="tablist"
              aria-label="Filter skills by category"
            >
              {filterOptions.map((option) => {
                const isSelected = filter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(option.id)}
                    className={`shrink-0 whitespace-nowrap rounded-[6px] px-3.5 py-2 font-label text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary ${
                      isSelected
                        ? 'bg-light-secondary text-light-on-secondary shadow-xs'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span
                      className={`ml-1.5 tabular-nums ${
                        isSelected
                          ? 'text-light-on-secondary/75'
                          : 'text-light-outline'
                      }`}
                    >
                      ({option.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div
            key={filter}
            className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          >
            {visibleSkills.map((skill, idx) => (
              <div
                key={skill.id}
                style={{ animationDelay: `${Math.min(idx * 30, 240)}ms` }}
                className="animate-filter-in"
              >
                <GlowCard className="h-full rounded-[14px] border border-light-outline-variant hover:-translate-y-1 hover:border-light-secondary">
                  <article className="relative z-10 flex h-full flex-col justify-between gap-4 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <SkillIcon icon={skill.icon} category={skill.category} />
                      <span className="font-label text-xs font-medium text-light-on-surface-variant">
                        {skill.categoryLabel}
                      </span>
                    </div>
                    <h3 className="font-title text-[15px] font-semibold leading-snug text-light-primary">
                      {skill.name}
                    </h3>
                  </article>
                </GlowCard>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
