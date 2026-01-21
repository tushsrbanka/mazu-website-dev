import { Hero } from '../components/Hero';
import { LogoTicker } from '../components/LogoTicker';
import { Features } from '../components/Features';
import { Services } from '../components/Services';
import { FAQ } from '../components/FAQ';
import { Templates } from '../components/Templates';
import { Testimonials } from '../components/Testimonials';
import { CTA } from '../components/CTA';
import { AIIntegrationSection } from '../components/AIIntegrationSection';

export function HomePage() {
  return (
    <>
      <Hero showDevicesOnRight={false} showDevicesInCTA={true} />
      <LogoTicker />
      <AIIntegrationSection />
      <Features />
      <Services />
      <Templates />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}