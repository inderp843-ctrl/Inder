import { ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-transparent"
    >
      <div
        className="hero-grid-pattern pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-20 mx-auto max-w-[1200px] px-4 py-14 md:px-6 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <p className="animate-hero-enter font-label text-sm font-semibold text-light-secondary">
              {PROFILE.name}
              <span className="mx-2 text-light-outline" aria-hidden="true">
                ·
              </span>
              <span className="text-light-on-surface-variant">
                {PROFILE.availability}
              </span>
            </p>

            <div className="animate-hero-enter-delay-1 flex flex-col gap-4">
              <h1 className="headline-gradient max-w-2xl text-balance font-display text-[34px] font-bold leading-[1.12] tracking-[-0.025em] md:text-[56px] md:leading-[1.08]">
                {PROFILE.headline}
              </h1>

              <p className="max-w-[58ch] text-pretty font-body text-[17px] leading-[1.68] text-light-on-surface-variant">
                {PROFILE.subtitle}
              </p>
            </div>

            <div className="animate-hero-enter-delay-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-light-outline-variant py-3 font-body text-sm text-light-on-surface-variant">
              <span className="font-semibold text-light-primary">
                Target roles:
              </span>
              {PROFILE.targetRoles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-3">
                  <span>{role}</span>
                  {index < PROFILE.targetRoles.length - 1 && (
                    <span className="text-light-outline" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="animate-hero-enter-delay-3 flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-light-secondary px-6 py-3 font-label text-sm font-semibold text-light-on-secondary shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <span>Explore Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#resume"
                className="weather-card inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-light-outline-variant px-6 py-3 font-label text-sm font-semibold text-light-primary hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer me"
                className="weather-card inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-light-outline-variant px-4 py-3 font-label text-sm font-semibold text-light-secondary hover:-translate-y-0.5 hover:bg-light-secondary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Hero Portrait with rotating seasonal halo ring */}
          <div className="animate-hero-enter-delay-2 flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="animate-gentle-float relative w-full max-w-[400px] rounded-[22px] p-[2px]">
              {/* Rotating conic glow ring */}
              <div
                aria-hidden="true"
                className="portrait-ring absolute inset-0 rounded-[22px] opacity-80 blur-[1px]"
              />
              <div
                aria-hidden="true"
                className="portrait-ring absolute -inset-2 rounded-[26px] opacity-25 blur-xl"
              />

              <div className="relative rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest/95 p-4 backdrop-blur-xl">
                <div className="aspect-square w-full overflow-hidden rounded-[12px] bg-light-surface-container">
                  <ResilientImage
                    src={PROFILE.portraitUrl}
                    alt={PROFILE.portraitAlt}
                    fallbackLabel={PROFILE.name}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    width={1200}
                    height={1200}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 pt-4">
                  <div className="flex flex-col">
                    <span className="font-title text-base font-semibold text-light-primary">
                      {PROFILE.name}
                    </span>
                    <span className="font-body text-[13px] text-light-on-surface-variant">
                      {PROFILE.location}
                    </span>
                  </div>
                  <span className="shrink-0 font-label text-xs font-semibold text-light-secondary">
                    {PROFILE.shortYear}
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
