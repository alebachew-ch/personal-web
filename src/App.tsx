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
import { POSTS } from './data/posts';
import type { BlogPost, Project } from './types/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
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

  const nextPost = useMemo(() => {
    if (!selectedPost) return null;
    const currentIndex = POSTS.findIndex((post) => post.id === selectedPost.id);
    if (currentIndex === -1 || POSTS.length < 2) return null;
    return POSTS[(currentIndex + 1) % POSTS.length];
  }, [selectedPost]);

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#f4f4f5] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#09090b]"
      >
        Skip to content
      </a>

      <Navbar onContactClick={handleContactClick} />

      <main id="main-content">
        <Hero />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <BlogSection onSelectPost={setSelectedPost} />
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

      {selectedPost ? (
        <ArticleModal
          post={selectedPost}
          nextPost={nextPost}
          onClose={() => setSelectedPost(null)}
          onSelectPost={(post) => setSelectedPost(post)}
        />
      ) : null}
    </div>
  );
}
