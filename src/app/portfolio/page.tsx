import { PortfolioNav } from '@/components/portfolio/Nav';
import { Hero } from '@/components/portfolio/Hero';
import { About } from '@/components/portfolio/About';
import { Experience } from '@/components/portfolio/Experience';
import { Projects } from '@/components/portfolio/Projects';
import { Skills } from '@/components/portfolio/Skills';
import { Certifications } from '@/components/portfolio/Certifications';
import { Contact } from '@/components/portfolio/Contact';
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter';

export default function PortfolioPage() {
  return (
    <>
      <PortfolioNav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <PortfolioFooter />
    </>
  );
}