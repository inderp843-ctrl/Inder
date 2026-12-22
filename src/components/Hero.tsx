import { ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-light-outline-variant bg-light-surface-container-lowest"
    >
      <div
        className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-light-surface-container-lowest/70"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 py-12 md:px-6 md:py-16 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <p className="font-label text-sm font-semibold text-light-secondary">
              {PROFILE.name}
              <span className="mx-2 text-light-outline" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.availability}</span>
            </p>

            <div className="flex flex-col gap-4">
              <h1 className="max-w-2xl text-balance font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-light-primary md:text-[52px] md:leading-[1.12]">
                {PROFILE.headline}
              </h1>

              <p className="max-w-[58ch] text-pretty font-body text-[17px] leading-[1.65] text-light-on-surface-variant">
                {PROFILE.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-light-surface-variant py-3 font-body text-sm text-light-on-surface-variant">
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

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-light-primary px-6 py-3 font-label text-sm font-semibold text-light-on-primary shadow-xs transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#resume"
                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest px-6 py-3 font-label text-sm font-semibold text-light-primary transition-colors duration-150 hover:border-light-secondary hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer me"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-label text-sm font-semibold text-light-secondary transition-colors duration-150 hover:bg-light-secondary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Hero Portrait */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="w-full max-w-[400px] rounded-[20px] border border-light-outline-variant bg-light-surface-container-low p-4 shadow-xs">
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
                  className="h-full w-full object-cover object-top"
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
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
