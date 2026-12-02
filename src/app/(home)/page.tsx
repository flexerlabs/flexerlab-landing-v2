import { Footer } from "@/components/layout/footer";
import { CtaSection } from "./_components/cta-section";
import { FaqSection } from "./_components/faq-section";
import { FeaturesSection } from "./_components/features-section";
import { HeroSection } from "./_components/hero-section";
import { IntroductionSection } from "./_components/introduction-section";
import { ShowcaseSection } from "./_components/showcase-section";
import { SiteHeader } from "./_components/site-header";
import { TestimonialsSection } from "./_components/testimonials-section";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <div className="hero-stage relative overflow-x-clip text-white">
        <a href="#hero-heading" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
      </div>

      <main>
        <div className="hero-stage relative overflow-x-clip text-white">
          <HeroSection />
        </div>
        <IntroductionSection />
        <FeaturesSection />
        <ShowcaseSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
