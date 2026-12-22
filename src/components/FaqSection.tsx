import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolio';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="border-b border-light-outline-variant bg-light-surface py-12 md:py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 md:px-6">
        <div className="flex max-w-2xl flex-col gap-2">
          <p className="font-label text-xs font-semibold tracking-wide text-light-secondary">
            Questions &amp; Answers
          </p>
          <h2 className="font-headline text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-light-primary md:text-[32px]">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-[15px] leading-[1.6] text-light-on-surface-variant">
            Quick answers about my internship availability, SEO experience,{' '}
            <a
              href="#skills"
              className="font-semibold text-light-secondary underline decoration-light-secondary/40 underline-offset-4 transition-colors hover:text-light-primary"
            >
              digital marketing tools
            </a>
            , and{' '}
            <a
              href="#projects"
              className="font-semibold text-light-secondary underline decoration-light-secondary/40 underline-offset-4 transition-colors hover:text-light-primary"
            >
              academic case studies
            </a>
            .
          </p>
        </div>

        <div className="flex max-w-3xl flex-col divide-y divide-light-outline-variant overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-light-secondary"
                  >
                    <span className="font-title text-[16px] font-semibold leading-snug text-light-primary">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-light-secondary transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${item.id}`}
                  hidden={!isOpen}
                  className="px-6 pb-5 pt-0"
                >
                  <p className="text-pretty font-body text-[15px] leading-[1.65] text-light-on-surface-variant">
                    {item.answer}{' '}
                    {item.linkHref && item.linkLabel && (
                      <a
                        href={item.linkHref}
                        className="font-semibold text-light-secondary underline decoration-light-secondary/40 underline-offset-4 transition-colors hover:text-light-primary"
                      >
                        {item.linkLabel}
                      </a>
                    )}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
