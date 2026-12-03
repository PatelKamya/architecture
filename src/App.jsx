import Header from './components/Header';
import ScrollVideoHero from './components/ScrollVideoHero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ApproachSection from './components/ApproachSection';
import ProcessSection from './components/ProcessSection';
import WhyChooseSection from './components/WhyChooseSection';
import TestimonialsSection from './components/TestimonialsSection';
import ConversionSection from './components/ConversionSection';
import Footer from './components/Footer';
import { useRevealOnScroll } from './hooks/useIntersectionReveal';

export default function App() {
  useRevealOnScroll();
  return (
    <>
      <Header />
      <main>
        <ScrollVideoHero />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ApproachSection />
        <ProcessSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <ConversionSection />
      </main>
      <Footer />
    </>
  );
}
