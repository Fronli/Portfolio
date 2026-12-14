import { useCallback, useEffect, useState } from 'react';
import { appEnv } from './config/env';
import { portfolioData } from './data/portfolio';
import type { NavSectionId } from './types/portfolio';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { HighlightMetricCard } from './components/HighlightMetricCard';
import { TechStackCard } from './components/TechStackCard';
import { GithubContributionsCard } from './components/GithubContributionsCard';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingDock } from './components/FloatingDock';
import { Footer } from './components/Footer';

const SECTION_IDS: NavSectionId[] = [
  'home',
  'projects',
  'stack',
  'about',
  'contact',
];

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');

  useEffect(() => {
    if (appEnv.appTitle) {
      document.title = appEnv.appTitle;
    }
  }, []);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom < 64) {
        setActiveSection('contact');
        return;
      }

      const probeOffset = window.innerHeight * 0.32;
      let current: NavSectionId = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeOffset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
    };
  }, []);

  const handleNavigate = useCallback((id: NavSectionId) => {
    setActiveSection(id);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-[#F5F5F5]">
      <main className="mx-auto w-full max-w-[960px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9">
        {/* HERO SECTION */}
        <section id="home" className="scroll-mt-8" aria-label="Home">
          <HeroSection
            identity={portfolioData.identity}
            hero={portfolioData.hero}
            socialLinks={portfolioData.contact.socialLinks}
          />
        </section>

        {/* FEATURED PROJECTS + HIGHLIGHT METRIC */}
        <div className="mt-10 sm:mt-12 space-y-5">
          <ProjectsSection projects={portfolioData.projects} />
          <HighlightMetricCard metric={portfolioData.highlightMetric} />
        </div>

        {/* TECH STACK + GITHUB CONTRIBUTIONS */}
        <div className="mt-14 sm:mt-16 space-y-5">
          <TechStackCard techStack={portfolioData.techStack} />
          <GithubContributionsCard github={portfolioData.github} />
        </div>

        {/* ABOUT SECTION */}
        <div className="mt-14 sm:mt-16">
          <AboutSection
            identity={portfolioData.identity}
            aboutSection={portfolioData.aboutSection}
          />
        </div>

        {/* CONTACT SECTION */}
        <div className="mt-14 sm:mt-16">
          <ContactSection contact={portfolioData.contact} />
        </div>

        {/* MINIMALIST FOOTER */}
        <Footer
          identity={portfolioData.identity}
          tagline={portfolioData.contact.footerTagline}
          onNavigate={handleNavigate}
        />
      </main>

      {/* FLOATING BOTTOM DOCK NAVIGATION */}
      <FloatingDock activeSection={activeSection} onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
