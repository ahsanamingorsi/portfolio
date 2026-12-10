import { About } from '../components/about/About';
import { Achievements } from '../components/achievements/Achievements';
import { Contact } from '../components/contact/Contact';
import { Creator } from '../components/creator/Creator';
import { Gallery } from '../components/gallery/Gallery';
import { Hero } from '../components/hero/Hero';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { Skills } from '../components/skills/Skills';
import { ExperienceSection } from '../components/timeline/ExperienceSection';
import { homeSeo } from '../data/seo';
import { useSeo } from '../lib/seo';

export default function HomePage() {
  useSeo(homeSeo.title, homeSeo.description, '/');
  return (
    <>
      <Hero />
      <About />
      <ProjectsSection />
      <Skills />
      <ExperienceSection />
      <Gallery />
      <Creator />
      <Achievements />
      <Contact />
    </>
  );
}
