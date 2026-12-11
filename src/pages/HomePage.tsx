import { PageTransition } from '../components/common/PageTransition';
import { HeroSection } from '../components/home/HeroSection';
import { AboutSection } from '../components/home/AboutSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { FeaturedProjectsSection } from '../components/home/FeaturedProjectsSection';
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { ContactCTASection } from '../components/home/ContactCTASection';

export function HomePage() {
  return (
    <PageTransition title="TRUCRAFT INTERIOR | Spaces Crafted for a Better Tomorrow">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <FeaturedProjectsSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactCTASection />
    </PageTransition>
  );
}

