import { ScrollAnimation } from './ScrollAnimation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

export function FAQGSTInvoicing() {
  const faqs = [
    {
      question: "What is GST invoicing and why is it important?",
      answer: "GST invoicing is a mandatory billing process for businesses registered under GST. It ensures compliance with tax regulations, enables input tax credit claims, and maintains transparent financial records for your business operations."
    },
    {
      question: "Can I create GST-compliant invoices for free?",
      answer: "Yes, Mazu offers a completely free GST invoicing tool that generates fully compliant invoices with all mandatory fields including GSTIN, HSN/SAC codes, tax breakup, and more. No hidden charges or limitations on basic features."
    },
    {
      question: "What information is required for a GST invoice?",
      answer: "A GST-compliant invoice must include: Invoice number and date, supplier and recipient GSTIN, billing and shipping addresses, HSN/SAC codes, item description, quantity, rate, taxable value, GST rate and amount (CGST, SGST/IGST), and the total invoice value."
    },
    {
      question: "How do I generate invoices for interstate vs intrastate sales?",
      answer: "Our system automatically detects the transaction type based on the billing state. For intrastate sales (within the same state), CGST and SGST are applied. For interstate sales (across different states), IGST is applied at the combined rate."
    },
    {
      question: "Can I customize my GST invoice template?",
      answer: "Yes, you can customize your invoice with your business logo, brand colors, and choose from multiple professional templates. All customizations maintain GST compliance while reflecting your brand identity."
    }
  ];

  return (
    <section className="py-[96px] px-[36px] pt-[96px] pr-[16px] pb-[0px] pl-[16px]">
      <div className="w-full mx-auto">
        <ScrollAnimation>
          <div className="flex flex-col items-center mb-12">
            {/* Tag */}
            <div 
              style={{
                backgroundColor: '#F2F6FC',
                border: '1px solid #D6E2F5',
                borderRadius: '6px',
                paddingLeft: '12px',
                paddingRight: '12px',
                paddingTop: '6px',
                paddingBottom: '6px',
                fontSize: '14px',
                fontWeight: 300,
                color: '#2860CC',
                marginBottom: '24px',
                width: 'fit-content'
              }}
            >
              FAQ's
            </div>

            {/* Heading */}
            <h2 
              className="text-[28px] md:text-[42px] leading-[32px] md:leading-[50.4px] text-center md:text-left"
              style={{
                fontWeight: 600,
                color: '#1B3B6F'
              }}
            >
              We are here to help.
            </h2>

            {/* Subheading */}
            <p 
              className="text-[16px] md:text-[18px] leading-[24px] md:leading-[28.8px] text-center md:text-left"
              style={{
                fontSize: '18px',
                fontWeight: 400,
                color: '#5A6B87'
              }}
            >
              FAQ's designed to provide the information you need.
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="max-w-[860px] mx-auto mx-[130px]" style={{ marginTop: '0px', marginBottom: '0px', padding: '1px' }}>
            <Accordion type="multiple" defaultValue={[]}>
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="mb-4 bg-white rounded-2xl border border-[#D8E5F3]"
                  style={{ boxSizing: 'border-box' }}
                >
                  <AccordionTrigger 
                    className="px-6 py-5 hover:no-underline"
                    style={{ 
                      color: '#1B3B6F',
                    }}
                  >
                    <span className="text-left" style={{ fontSize: '18px', fontWeight: 500 }}>{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent 
                    className="px-6 pb-5"
                    style={{ 
                      color: '#546682',
                    }}
                  >
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}