import { useCallback, useEffect, useState } from 'react';
import { AboutSkills } from './components/AboutSkills';
import { CaseStudyModal } from './components/CaseStudyModal';
import { EducationResumeContact } from './components/EducationResumeContact';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { NAV_LINKS, PROJECTS, type ProjectItem } from './data/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrlMeta = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]'
    );
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const observers: IntersectionObserver[] = [];

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length > 0) {
        setActiveSection(visible[0].target.id);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-25% 0px -55% 0px',
      threshold: [0.1, 0.25, 0.5],
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });
    observers.push(observer);

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleNavigateProject = useCallback((direction: 'prev' | 'next') => {
    setSelectedProject((current) => {
      if (!current) return null;
      const idx = PROJECTS.findIndex((p) => p.id === current.id);
      if (idx === -1) return current;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % PROJECTS.length
          : (idx - 1 + PROJECTS.length) % PROJECTS.length;
      return PROJECTS[nextIdx];
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-light-surface text-light-on-surface">
      <Navbar activeSection={activeSection} />

      <main className="flex-1">
        <Hero />
        <AboutSkills />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <EducationResumeContact />
      </main>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />
    </div>
  );
}
