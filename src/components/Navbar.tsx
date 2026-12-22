import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface-container-lowest/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 md:px-6">
        <a
          href="#home"
          className="shrink-0 whitespace-nowrap rounded-sm font-headline text-2xl font-bold tracking-tight text-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
        >
          {PROFILE.monogram}
          <span className="text-light-secondary">.</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 font-label text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary ${
                  isActive
                    ? 'text-light-secondary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[21px] h-[2px] bg-light-secondary transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#resume"
            className="hidden shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-light-primary px-4 py-2.5 font-label text-sm font-semibold text-light-on-primary shadow-xs transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest text-light-primary transition-colors duration-150 hover:bg-light-secondary-container hover:text-light-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-4 lg:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-md px-3 py-2.5 font-label text-sm font-semibold transition-colors duration-150 ${
                    isActive
                      ? 'bg-light-secondary-container text-light-secondary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#resume"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-[10px] bg-light-primary px-4 py-2.5 font-label text-sm font-semibold text-light-on-primary transition-colors duration-150 hover:bg-light-primary-container"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
