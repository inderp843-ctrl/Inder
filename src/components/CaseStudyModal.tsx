import { useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onNavigate('prev');
      if (event.key === 'ArrowRight') onNavigate('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest/95 shadow-2xl backdrop-blur-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant px-6 py-5">
          <div className="flex flex-col gap-1">
            <p className="font-label text-xs font-semibold text-light-secondary tabular-nums">
              Case Study {project.index}
              <span className="mx-2 text-light-outline" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-light-on-surface-variant">
                {project.category}
              </span>
            </p>
            <h2
              id="case-study-modal-title"
              className="font-headline text-xl font-bold leading-snug text-light-primary md:text-2xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-light-outline-variant bg-light-surface-container text-light-primary transition-colors duration-150 hover:border-light-secondary hover:bg-light-secondary-container hover:text-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-6">
          <div className="aspect-video w-full overflow-hidden rounded-[12px] border border-light-surface-variant bg-light-surface-container">
            <ResilientImage
              src={project.imageUrl}
              alt={project.imageAlt}
              fallbackLabel={project.shortTitle}
              width={1280}
              height={720}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
              Objective
            </h3>
            <p className="font-body text-[15px] leading-[1.65] text-light-on-surface">
              {caseStudy.objective}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-light-surface-variant pt-5 md:grid-cols-2">
            <section className="flex flex-col gap-2.5">
              <h3 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                Research
              </h3>
              <ul className="flex list-disc flex-col gap-1.5 pl-4 font-body text-[14px] leading-[1.6] text-light-on-surface-variant">
                {caseStudy.research.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-2.5">
              <h3 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                Strategy
              </h3>
              <ul className="flex list-disc flex-col gap-1.5 pl-4 font-body text-[14px] leading-[1.6] text-light-on-surface-variant">
                {caseStudy.strategy.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-2.5">
              <h3 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                Execution
              </h3>
              <ul className="flex list-disc flex-col gap-1.5 pl-4 font-body text-[14px] leading-[1.6] text-light-on-surface-variant">
                {caseStudy.execution.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-2.5">
              <h3 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                Deliverables
              </h3>
              <ul className="flex list-disc flex-col gap-1.5 pl-4 font-body text-[14px] leading-[1.6] text-light-on-surface-variant">
                {caseStudy.deliverables.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-light-surface-variant pt-5">
            <h3 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
              Key Learnings
            </h3>
            <ul className="flex list-disc flex-col gap-1.5 pl-4 font-body text-[14px] leading-[1.6] text-light-on-surface-variant">
              {caseStudy.learnings.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-light-surface-variant pt-4">
            <p className="font-body text-[13px] text-light-on-surface-variant">
              <span className="font-semibold text-light-primary">
                Tools &amp; methods:{' '}
              </span>
              {caseStudy.toolsUsed.join(' · ')}
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline-variant bg-light-surface-container-low px-6 py-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              className="inline-flex items-center gap-1 rounded-[10px] border border-light-outline-variant bg-light-surface-container px-3 py-2 font-label text-xs font-semibold text-light-primary transition-colors duration-150 hover:border-light-secondary hover:bg-light-secondary-container hover:text-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              className="inline-flex items-center gap-1 rounded-[10px] border border-light-outline-variant bg-light-surface-container px-3 py-2 font-label text-xs font-semibold text-light-primary transition-colors duration-150 hover:border-light-secondary hover:bg-light-secondary-container hover:text-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[10px] bg-light-secondary px-4 py-2 font-label text-xs font-semibold text-light-on-secondary shadow-sm transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Live Website</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-[10px] border border-light-outline-variant bg-light-surface-container px-4 py-2 font-label text-xs font-semibold text-light-primary transition-colors duration-150 hover:border-light-secondary hover:bg-light-secondary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
