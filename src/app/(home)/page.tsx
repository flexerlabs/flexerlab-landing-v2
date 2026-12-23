import { Footer } from "@/components/layout/Footer";
import { CtaSection } from "./components/cta-section";
import { FaqSection } from "./components/faq-section";
import { FeaturesSection } from "./components/features-section";
import { HeroSection } from "./components/hero-section";
import { IntroductionSection } from "./components/introduction-section";
import { LogoSection } from "./components/logo-section";
import { ProjectsGridSection } from "./components/projects-grid-section";
import { ShowcaseSection } from "./components/showcase-section";
import { ServicePricingSection } from "./components/service-pricing-section";
import { TestimonialsSection } from "./components/testimonials-section";
import { Header } from "@/components/layout/Header";

export default function Home() {
    const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: "product.name",
    image: "",
    description: "product.description",
  }

  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main>
        <div className="hero-stage relative overflow-x-clip text-white">
          <HeroSection />
        </div>
        <IntroductionSection />
        <FeaturesSection />
        <ShowcaseSection />
        <ProjectsGridSection />
        {/* <TestimonialsSection /> */}
        <ServicePricingSection />
        <FaqSection />
        <CtaSection />
        <LogoSection />
      </main>
      <Footer />
    </div>
  );
}
