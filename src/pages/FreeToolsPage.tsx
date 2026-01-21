import { Hero } from '../components/Hero';
import { FreeTools } from '../components/FreeTools';
import { FAQ } from '../components/FAQ';

export function FreeToolsPage() {
  return (
    <>
      <Hero 
        heading="Free Tools to Simplify Your Accounting." 
        subheading="Access smart, easy-to-use tools for invoices, GST, and more — no sign-up, no cost. Start managing your business better, one tool at a time."
        showAnimatedText={false}
      />
      <FreeTools />
      <FAQ />
    </>
  );
}
