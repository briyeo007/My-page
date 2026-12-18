import { Suspense } from 'react';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import AboutSection from '@/components/sections/AboutSection';
import CurrentWorkSection from '@/components/sections/CurrentWorkSection';
import SkillSection from '@/components/sections/SkillSection';
import ContactSection from '@/components/sections/ContactSection';

// Suspense 경계마다 따로 hydrate 되어 첫 로딩 때 긴 작업이 생기지 않는다
const sections = [ProjectsSection, AboutSection, CurrentWorkSection, SkillSection, ContactSection];

function HomePage() {
  return (
    <>
      <HeroSection />
      {sections.map((SectionComponent, i) => (
        <Suspense key={i} fallback={null}>
          <SectionComponent />
        </Suspense>
      ))}
    </>
  );
}

export default HomePage;
