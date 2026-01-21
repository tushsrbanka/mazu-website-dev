import { Hero } from '../components/Hero';
import { Industries } from '../components/Industries';

export function IndustriesPage() {
  return (
    <>
      <Hero 
        heading="Solutions Tailored for Your Industry"
        subheading="Whether you're in retail, hospitality, manufacturing, or beyond—our platform adapts to your unique business needs with specialized tools and features."
        showAnimatedText={false}
        showBadges={false}
        showInputFields={false}
        showDevicesOnRight={false}
        showDevicesInCTA={true}
        showHeroImage={false}
        centerAlign={true}
      />
      <Industries />
    </>
  );
}
