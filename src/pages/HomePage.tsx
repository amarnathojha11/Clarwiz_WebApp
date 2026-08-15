import { HeroSection } from '../components/sections/HeroSection';
import { ValuePropsSection } from '../components/sections/ValuePropsSection';
import { FeatureDeepDiveSection } from '../components/sections/FeatureDeepDiveSection';
import { DarkWorkflowShowcaseSection } from '../components/sections/DarkWorkflowShowcaseSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { IntegrationEcosystemSection } from '../components/sections/IntegrationEcosystemSection';
import { SecurityTrustSection } from '../components/sections/SecurityTrustSection';
import { ImplementationSection } from '../components/sections/ImplementationSection';
import { CtaBannerSection } from '../components/sections/CtaBannerSection';

export function HomePage() {
  return (
    <div className="w-full">
      {/* 1. Hero Section with Live Workspace Simulation */}
      <HeroSection />

      {/* 2. Core Value Propositions (Trio Cards) */}
      <ValuePropsSection />

      {/* 3. Deep-Dive Feature Blocks (4 Zig-zag Alternating Blocks) */}
      <FeatureDeepDiveSection />

      {/* 4. Dark Command Hub & Department Workflows */}
      <DarkWorkflowShowcaseSection />

      {/* 5. Customer Testimonials & Reviews */}
      <TestimonialsSection />

      {/* 6. Integrations Ecosystem & 100+ Connectors */}
      <IntegrationEcosystemSection />

      {/* 7. Bank-Grade Security & SOC-2 Architecture */}
      <SecurityTrustSection />

      {/* 8. Implementation Outcome & Dedicated FDE Support */}
      <ImplementationSection />

      {/* 9. Bottom CTA Conversion Banner */}
      <CtaBannerSection />
    </div>
  );
}
