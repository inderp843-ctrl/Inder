import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Link2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { EDUCATION, NAV_LINKS, PROFILE } from '../data/portfolio';
import { FaqSection } from './FaqSection';
import { GlowCard } from './GlowCard';
import { Reveal } from './Reveal';

export function EducationResumeContact() {
  const [resumePrepared, setResumePrepared] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const handleCopyPortfolioLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleDownloadResume = () => {
    setResumePrepared(true);
    window.print();
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Enquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmittedMailto(mailtoHref);
  };

  return (
    <>
      {/* Education Timeline */}
      <section
        id="education"
        className="relative z-20 border-b border-light-outline-variant bg-light-surface-container-low/55 py-12 md:py-16 lg:py-24"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 md:px-6">
          <Reveal className="flex flex-col gap-1.5">
            <p className="font-label text-xs font-semibold tracking-wide text-light-secondary">
              Academic Background
            </p>
            <h2 className="font-headline text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-light-primary md:text-[32px]">
              Education
            </h2>
          </Reveal>

          <Reveal delayMs={80}>
            <GlowCard className="max-w-3xl rounded-[20px] border border-light-outline-variant hover:-translate-y-0.5">
            <article className="relative z-10 p-6 md:p-8">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-xs font-semibold">
                <span className="text-light-secondary">{EDUCATION.status}</span>
                <span className="text-light-outline" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-light-on-surface-variant">
                  {EDUCATION.location}
                </span>
              </div>

              <h3 className="font-headline text-[22px] font-semibold leading-snug text-light-primary">
                {EDUCATION.degree}
              </h3>

              <p className="font-title text-base font-semibold text-light-secondary">
                {EDUCATION.institution}
              </p>

              <p className="text-pretty font-body text-[15px] leading-[1.65] text-light-on-surface-variant">
                {EDUCATION.description}
              </p>
            </div>
            </article>
            </GlowCard>
          </Reveal>
        </div>
      </section>

      {/* Resume Preview Section */}
      <section
        id="resume"
        className="relative z-20 border-b border-light-outline-variant py-12 md:py-16 lg:py-24"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 md:px-6">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex flex-col gap-1.5">
              <p className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                Curriculum Vitae
              </p>
              <h2 className="font-headline text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-light-primary md:text-[32px]">
                Resume Preview
              </h2>
            </div>

            <button
              type="button"
              onClick={handleDownloadResume}
              className="no-print inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-light-secondary px-6 py-3 font-label text-sm font-semibold text-light-on-secondary shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </button>
          </Reveal>

          {resumePrepared && (
            <div
              role="status"
              className="flex items-center gap-2.5 rounded-[12px] border border-light-secondary/40 bg-light-secondary-container px-4 py-3 text-light-on-secondary-container"
            >
              <CheckCircle2
                className="h-5 w-5 shrink-0 text-light-secondary"
                aria-hidden="true"
              />
              <span className="font-body text-sm">
                Print dialog opened — choose &ldquo;Save as PDF&rdquo; to export{' '}
                {PROFILE.resumeFileName}.
              </span>
            </div>
          )}

          {/* Embedded Resume Sheet */}
          <Reveal delayMs={80}>
            <div
              id="resume-print-sheet"
              className="weather-card rounded-[20px] border border-light-outline-variant p-6 md:p-8"
            >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-4 border-b border-light-outline-variant pb-6 md:flex-row md:items-center lg:col-span-12">
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-2xl font-bold text-light-primary">
                    {PROFILE.name}
                  </h3>
                  <p className="font-body text-[15px] text-light-secondary">
                    {PROFILE.resumeRoleLine}
                  </p>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 font-body text-[13px] text-light-on-surface-variant">
                  <span>{PROFILE.location}</span>
                  <span>{PROFILE.email}</span>
                  <span className="tabular-nums">{PROFILE.phone}</span>
                </div>
              </div>

              <div className="flex flex-col gap-6 lg:col-span-5">
                <div className="flex flex-col gap-1.5">
                  <h4 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                    Target Roles
                  </h4>
                  <p className="font-body text-[15px] text-light-on-surface">
                    {PROFILE.targetRoles.join(', ')}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h4 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                    Education
                  </h4>
                  <p className="font-title text-[15px] font-semibold text-light-primary">
                    BBA (Digital Business) — Currently SYBBA
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    {EDUCATION.institution}, Mumbai
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h4 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                    Tools &amp; Platforms
                  </h4>
                  <p className="font-body text-[14px] leading-[1.6] text-light-on-surface-variant">
                    Canva, CapCut, Meta Business Suite, Google Analytics, Google
                    Ads, Microsoft Excel, WordPress, Google AI Studio
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-6 lg:col-span-7">
                <div className="flex flex-col gap-1.5">
                  <h4 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                    Core Marketing Skills
                  </h4>
                  <p className="font-body text-[14px] leading-[1.6] text-light-on-surface-variant">
                    Search Engine Optimization, Keyword Research, Social Media
                    Marketing, Content Planning, On-Page SEO, Digital Campaign
                    Research, Brand Communication
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <h4 className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                    Academic Projects
                  </h4>
                  <ul className="flex flex-col gap-3">
                    <li className="flex flex-col gap-0.5">
                      <span className="font-title text-[15px] font-semibold text-light-primary">
                        Stock Market Crashes – SEO Website
                      </span>
                      <span className="font-body text-[13px] leading-[1.55] text-light-on-surface-variant">
                        Built with Google AI Studio; keyword research, on-page
                        SEO, meta tags, alt text, and internal linking across 3
                        articles.
                      </span>
                    </li>
                    <li className="flex flex-col gap-0.5">
                      <span className="font-title text-[15px] font-semibold text-light-primary">
                        Zerodha – Social Media Marketing Strategy
                      </span>
                      <span className="font-body text-[13px] leading-[1.55] text-light-on-surface-variant">
                        Audience persona development, content planning, and
                        22-day social media calendar.
                      </span>
                    </li>
                    <li className="flex flex-col gap-0.5">
                      <span className="font-title text-[15px] font-semibold text-light-primary">
                        JioHotstar &amp; Nescafé – Brand &amp; Loyalty Research
                      </span>
                      <span className="font-body text-[13px] leading-[1.55] text-light-on-surface-variant">
                        Digital marketing strategy, audience engagement
                        analysis, and customer retention research.
                      </span>
                    </li>
                    <li className="flex flex-col gap-0.5">
                      <span className="font-title text-[15px] font-semibold text-light-primary">
                        Jawan Bhai Marwadi Khichiya Wala – Local Business Concept
                      </span>
                      <span className="font-body text-[13px] leading-[1.55] text-light-on-surface-variant">
                        Local SEO strategy, product catalogue planning, and
                        WhatsApp enquiry workflow.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* H2 QnA / FAQ Section */}
      <FaqSection />

      {/* Contact Section */}
      <section
        id="contact"
        className="relative z-20 py-12 md:py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 md:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Contact Details */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="flex flex-col gap-2">
                <p className="font-label text-xs font-semibold tracking-wide text-light-secondary">
                  Get in Touch
                </p>
                <h2 className="font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-light-primary md:text-[40px]">
                  Let&apos;s Work Together
                </h2>
                <p className="text-pretty font-body text-[15px] leading-[1.6] text-light-on-surface-variant">
                  Open to Digital Marketing, SEO, and Social Media Marketing
                  internship opportunities in Mumbai or remote.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="weather-card flex items-center gap-4 rounded-[14px] border border-light-outline-variant p-4 hover:-translate-y-0.5 hover:border-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-light-secondary-container text-light-secondary">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="font-label text-xs font-medium text-light-on-surface-variant">
                      Email
                    </span>
                    <span className="truncate font-title text-[15px] font-semibold text-light-primary">
                      {PROFILE.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="weather-card flex items-center gap-4 rounded-[14px] border border-light-outline-variant p-4 hover:-translate-y-0.5 hover:border-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-light-secondary-container text-light-secondary">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="font-label text-xs font-medium text-light-on-surface-variant">
                      Phone
                    </span>
                    <span className="font-title text-[15px] font-semibold text-light-primary tabular-nums">
                      {PROFILE.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={PROFILE.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="weather-card flex items-center gap-4 rounded-[14px] border border-light-outline-variant p-4 hover:-translate-y-0.5 hover:border-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-light-secondary-container text-light-secondary">
                    <Link2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="font-label text-xs font-medium text-light-on-surface-variant">
                      LinkedIn
                    </span>
                    <span className="break-words font-title text-[15px] font-semibold text-light-primary">
                      {PROFILE.linkedInLabel}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Contact Form */}
            <GlowCard className="rounded-[20px] border border-light-outline-variant lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="relative z-10 flex flex-col gap-4 p-6 md:p-8"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-light-primary">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setSubmittedMailto(null);
                      }}
                      placeholder="Your full name"
                      className="w-full rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/75 focus:border-light-secondary focus:outline-none focus:ring-2 focus:ring-light-secondary-container"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-light-primary">
                      Email
                    </span>
                    <div className="relative flex items-center">
                      <Mail
                        className="pointer-events-none absolute left-3.5 h-4 w-4 text-light-on-surface-variant"
                        aria-hidden="true"
                      />
                      <input
                        type="email"
                        required
                        inputMode="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setSubmittedMailto(null);
                        }}
                        placeholder="you@company.com"
                        className="w-full rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest py-3 pl-10 pr-4 font-body text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/75 focus:border-light-secondary focus:outline-none focus:ring-2 focus:ring-light-secondary-container"
                      />
                    </div>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-primary">
                    Subject
                  </span>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      setSubmittedMailto(null);
                    }}
                    placeholder="Internship opportunity or project enquiry"
                    className="w-full rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/75 focus:border-light-secondary focus:outline-none focus:ring-2 focus:ring-light-secondary-container"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-primary">
                    Message
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setSubmittedMailto(null);
                    }}
                    placeholder="Share role details, team context, or how we can collaborate..."
                    className="w-full rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-[15px] text-light-on-surface placeholder:text-light-on-surface-variant/75 focus:border-light-secondary focus:outline-none focus:ring-2 focus:ring-light-secondary-container"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-light-secondary px-6 py-3 font-label text-sm font-semibold text-light-on-secondary shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>

                  {submittedMailto && (
                    <div
                      role="status"
                      className="flex flex-wrap items-center gap-2 font-body text-sm text-light-secondary"
                    >
                      <span>Ready to send to {PROFILE.email}.</span>
                      <a
                        href={submittedMailto}
                        className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 hover:text-light-primary"
                      >
                        <span>Open email app</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </form>
            </GlowCard>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 border-t border-light-outline-variant bg-light-surface-container-lowest/90 py-12 text-light-primary backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 md:px-6">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-light-outline-variant pb-6 md:flex-row md:items-center">
            <div className="flex flex-col gap-1">
              <span className="font-headline text-2xl font-bold text-light-primary">
                {PROFILE.monogram}
                <span className="text-light-secondary">.</span>
              </span>
              <p className="font-body text-[13px] text-light-on-surface-variant">
                {PROFILE.name} · {PROFILE.headline}
              </p>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-6"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="font-label text-xs font-semibold text-light-on-surface-variant transition-colors duration-150 hover:text-light-primary"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#faq"
                className="font-label text-xs font-semibold text-light-on-surface-variant transition-colors duration-150 hover:text-light-primary"
              >
                FAQ
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyPortfolioLink}
                aria-label="Copy portfolio link"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] border border-light-outline-variant bg-light-surface-container px-3 font-label text-xs font-semibold text-light-primary transition-colors duration-150 hover:border-light-secondary hover:bg-light-secondary hover:text-light-on-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
              <a
                href={PROFILE.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="Inder Parihar LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-light-outline-variant bg-light-surface-container text-light-primary transition-colors duration-150 hover:border-light-secondary hover:bg-light-secondary hover:text-light-on-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <Link2 className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email to Inder Parihar"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-light-outline-variant bg-light-surface-container text-light-primary transition-colors duration-150 hover:border-light-secondary hover:bg-light-secondary hover:text-light-on-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 font-body text-[13px] text-light-on-surface-variant sm:flex-row sm:items-center">
            <span>© 2026 {PROFILE.name}. All rights reserved.</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
