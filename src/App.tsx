import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { useTheme } from './hooks/useTheme';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { CareersSection } from './sections/CareersSection';
import { ClientsSection } from './sections/ClientsSection';
import { ContactSection } from './sections/ContactSection';
import { HeroSection } from './sections/HeroSection';
import { LeadershipSection } from './sections/LeadershipSection';
import { LifeGallerySection } from './sections/LifeGallerySection';
import { ProjectGallery } from './sections/ProjectGallery';
import { RoadmapSection } from './sections/RoadmapSection';
import { ServiceMapSection } from './sections/ServiceMapSection';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      id="top"
      className="min-h-screen bg-slate-50 dark:bg-[#070B14] text-slate-900 dark:text-slate-100 flex flex-col transition-colors"
    >
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        <HeroSection />
        <CapabilitiesSection />
        <ProjectGallery />
        <ServiceMapSection theme={theme} />
        <ClientsSection />
        <LeadershipSection />
        <RoadmapSection />
        <LifeGallerySection />
        <CareersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
