import { useCallback, useMemo, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { BlogSection } from './components/BlogSection';
import { ArticleModal } from './components/ArticleModal';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PROJECTS } from './data/projects';
import { PUBLICATIONS } from './data/posts';
import type { Project, Publication } from './types/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleContactClick = useCallback(() => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  }, []);

  const handleStepProject = useCallback(
    (direction: -1 | 1) => {
      if (!selectedProject) return;
      const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
      const nextIndex = (currentIndex + direction + PROJECTS.length) % PROJECTS.length;
      setSelectedProject(PROJECTS[nextIndex]);
    },
    [selectedProject],
  );

  const nextPublication = useMemo(() => {
    if (!selectedPublication) return null;
    const currentIndex = PUBLICATIONS.findIndex((pub) => pub.id === selectedPublication.id);
    if (currentIndex === -1 || PUBLICATIONS.length < 2) return null;
    return PUBLICATIONS[(currentIndex + 1) % PUBLICATIONS.length];
  }, [selectedPublication]);

  return (
    <div className="min-h-screen bg-[#071226] text-[#f3f6fb]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#e2b13c] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#071226]"
      >
        Skip to content
      </a>

      <Navbar onContactClick={handleContactClick} />

      <main id="main-content">
        <Hero />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <BlogSection onSelectPublication={setSelectedPublication} />
        <AboutSection />
        <ContactSection nameInputRef={nameInputRef} />
      </main>

      <Footer />

      {selectedProject ? (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onPrev={() => handleStepProject(-1)}
          onNext={() => handleStepProject(1)}
        />
      ) : null}

      {selectedPublication ? (
        <ArticleModal
          publication={selectedPublication}
          nextPublication={nextPublication}
          onClose={() => setSelectedPublication(null)}
          onSelectPublication={(pub) => setSelectedPublication(pub)}
        />
      ) : null}
    </div>
  );
}
