import { PageTransition } from '../components/common/PageTransition';
import { HeroSection } from '../components/home/HeroSection';
import { ImpactStatsSection } from '../components/home/ImpactStatsSection';
import { AboutSection } from '../components/home/AboutSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { FeaturedProjectsSection } from '../components/home/FeaturedProjectsSection';
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { PartnerEcosystemSection } from '../components/home/PartnerEcosystemSection';
import { WorkspaceEstimatorSection } from '../components/home/WorkspaceEstimatorSection';
import { ContactCTASection } from '../components/home/ContactCTASection';

export function HomePage() {
  return (
    <PageTransition title="TRUCRAFT INTERIOR | Spaces Crafted for a Better Tomorrow">
      <HeroSection />
      <ImpactStatsSection />
      <AboutSection />
      <ServicesSection />
      <FeaturedProjectsSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <PartnerEcosystemSection />
      <WorkspaceEstimatorSection />
      <ContactCTASection />
    </PageTransition>
  );
}

