import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { GlowCard } from './GlowCard';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const featuredProject = PROJECTS[0];
  const otherProjects = PROJECTS.slice(1);

  return (
    <>
      <section
        id="projects"
        className="relative z-20 border-b border-light-outline-variant py-12 md:py-16 lg:py-24"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 md:px-6">
          <Reveal className="flex max-w-2xl flex-col gap-2">
            <p className="font-label text-xs font-semibold tracking-wide text-light-secondary">
              Selected Work
            </p>
            <h2 className="font-headline text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-light-primary md:text-[32px]">
              Featured Academic Projects
            </h2>
            <p className="font-body text-[15px] leading-[1.6] text-light-on-surface-variant">
              Applied coursework across SEO website builds, social media
              calendars, brand research, loyalty strategy, and local business
              digital concepts.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Project 01 (Featured Span 2 on Desktop) */}
            <Reveal className="md:col-span-2">
            <GlowCard className="h-full rounded-[20px] border border-light-outline-variant hover:-translate-y-1 hover:border-light-secondary/60">
            <article className="relative z-10 flex h-full flex-col justify-between gap-6 p-6">
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <button
                  type="button"
                  onClick={() => onSelectProject(featuredProject)}
                  aria-label={`Open case study for ${featuredProject.title}`}
                  className="group aspect-video w-full overflow-hidden rounded-[12px] border border-light-surface-variant bg-light-surface-container text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary md:col-span-6"
                >
                  <ResilientImage
                    src={featuredProject.imageUrl}
                    alt={featuredProject.imageAlt}
                    fallbackLabel={featuredProject.shortTitle}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-col gap-3.5 md:col-span-6">
                  <div className="flex items-center gap-2 font-label text-xs font-medium text-light-on-surface-variant">
                    <span className="font-semibold text-light-secondary tabular-nums">
                      Project {featuredProject.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredProject.category}</span>
                  </div>

                  <h3 className="font-headline text-[20px] font-semibold leading-snug text-light-primary">
                    {featuredProject.title}
                  </h3>

                  <p className="text-pretty font-body text-[15px] leading-[1.6] text-light-on-surface-variant">
                    {featuredProject.summary}
                  </p>

                  <p className="font-label text-xs font-medium text-light-primary/80">
                    {featuredProject.tags.join(' · ')}
                  </p>
                </div>
              </div>

              <footer className="flex flex-wrap items-center gap-3 border-t border-light-surface-variant pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(featuredProject)}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] bg-light-secondary px-4 py-2.5 font-label text-sm font-semibold text-light-on-secondary shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                >
                  <span>View Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {featuredProject.liveUrl && (
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] border border-light-outline-variant bg-light-surface-container px-4 py-2.5 font-label text-sm font-semibold text-light-secondary transition-colors duration-150 hover:border-light-secondary hover:bg-light-secondary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Website</span>
                  </a>
                )}
              </footer>
            </article>
            </GlowCard>
            </Reveal>

            {/* Projects 02–05 */}
            {otherProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={Math.min(idx * 70, 210)}>
              <GlowCard className="h-full rounded-[20px] border border-light-outline-variant hover:-translate-y-1 hover:border-light-secondary/60">
              <article
                className="relative z-10 flex h-full flex-col justify-between gap-5 p-6"
              >
                <div className="flex flex-col gap-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open case study for ${project.title}`}
                    className="group aspect-video w-full overflow-hidden rounded-[12px] border border-light-surface-variant bg-light-surface-container text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                  >
                    <ResilientImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fallbackLabel={project.shortTitle}
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex items-center gap-2 font-label text-xs font-medium text-light-on-surface-variant">
                    <span className="font-semibold text-light-secondary tabular-nums">
                      Project {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="font-headline text-lg font-semibold leading-snug text-light-primary">
                    {project.title}
                  </h3>

                  <p className="text-pretty font-body text-[15px] leading-[1.6] text-light-on-surface-variant">
                    {project.summary}
                  </p>

                  <p className="font-label text-xs font-medium text-light-primary/80">
                    {project.tags.join(' · ')}
                  </p>
                </div>

                <footer className="flex items-center border-t border-light-surface-variant pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] bg-light-secondary px-4 py-2.5 font-label text-sm font-semibold text-light-on-secondary shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                  >
                    <span>View Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </footer>
              </article>
              </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Directory Banner */}
      <section
        id="case-studies"
        className="relative z-20 border-y border-light-outline-variant bg-light-primary-container/90 py-12 text-light-on-primary-container backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-6">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="font-label text-xs font-semibold tracking-wide text-light-secondary">
              Deep Dive
            </p>
            <h2 className="font-headline text-2xl font-semibold leading-snug text-light-primary">
              Explore Full Project Case Studies
            </h2>
            <p className="font-body text-[15px] leading-[1.6] text-light-on-surface-variant">
              Each case study documents the objective, research, strategy,
              execution, tools used, deliverables, and key learnings.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(featuredProject)}
            className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-light-secondary px-6 py-3 font-label text-sm font-semibold text-light-on-secondary shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-inverse-primary"
          >
            <span>Read Case Study 01</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}
