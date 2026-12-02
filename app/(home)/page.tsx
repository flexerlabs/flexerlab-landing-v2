import { HeroSection } from "./_components/hero-section";
import { SiteHeader } from "./_components/site-header";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <div className="hero-stage relative overflow-x-clip text-white">
        <a href="#hero-heading" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main>
          <HeroSection />
        </main>
      </div>
    </div>
  );
}
