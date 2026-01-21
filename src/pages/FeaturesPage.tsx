import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { ScrollAnimation } from '../components/ScrollAnimation';

export function FeaturesPage() {
  const featureImages = [
    {
      src: 'https://images.unsplash.com/photo-1599154835000-33a380865ca8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlLXdheSUyMGJpbGwlMjBkb2N1bWVudHxlbnwxfHx8fDE3NjI4NTg4NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Instant E-Way Bill'
    },
    {
      src: 'https://images.unsplash.com/photo-1683117927786-f146451082fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5kJTIwZW1haWwlMjBpbnZvaWNlfGVufDF8fHx8MTc2Mjg1ODg0MHww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Send Invoices Easily'
    },
    {
      src: 'https://images.unsplash.com/photo-1762325393954-5300a6e35f5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21pemFibGUlMjB0ZW1wbGF0ZSUyMGRlc2lnbnxlbnwxfHx8fDE3NjI4NTg4NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Customizable Templates'
    },
    {
      src: 'https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBjYWxjdWxhdG9yJTIwYWNjb3VudGluZ3xlbnwxfHx8fDE3NjI4NTg4NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Tax Calculator'
    }
  ];

  return (
    <div>
      <Hero 
        heading="Powerful Features for Modern Accounting"
        subheading="Everything you need to manage your business finances efficiently, from invoicing to tax compliance."
        showAnimatedText={false}
        showBadges={false}
        showInputFields={false}
        showDevicesOnRight={true}
        showDevicesInCTA={false}
        showHeroImage={true}
        featureImages={featureImages}
        maxWidth800={true}
      />
      
      <Features />
    </div>
  );
}
