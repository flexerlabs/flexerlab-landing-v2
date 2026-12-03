import { Footer } from "@/components/layout/Footer";
import { CtaSection } from "./_components/cta-section";
import { FaqSection } from "./_components/faq-section";
import { FeaturesSection } from "./_components/features-section";
import { HeroSection } from "./_components/hero-section";
import { IntroductionSection } from "./_components/introduction-section";
import { LogoSection } from "./_components/logo-section";
import { ShowcaseSection } from "./_components/showcase-section";
import { TestimonialsSection } from "./_components/testimonials-section";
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
    <div className="flex flex-1 flex-col bg-white">

      <Header />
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
        <LogoSection />
      </main>

      <Footer />
    </div>
  );
}
