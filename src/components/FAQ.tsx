import { ScrollAnimation } from './ScrollAnimation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import svgPaths from "../imports/svg-3208ryl8rs";

export function FAQ() {
  const faqs = [
    {
      question: "Is Mazu's E-Way bill generator really free?",
      answer: "Yes, Mazu's E-Way bill generator is completely free for basic usage. We offer premium features for businesses with higher volume needs, but our core functionality remains free for all users."
    },
    {
      question: "How do I get started with your platform?",
      answer: "Getting started is simple. Just create an account, verify your email, and you'll have immediate access to our dashboard. We also offer a guided tour for new users to help you navigate the features."
    },
    {
      question: "What kind of support do you offer?",
      answer: "We provide comprehensive support including 24/7 email support, live chat during business hours, detailed documentation, video tutorials, and a dedicated account manager for premium users."
    },
    {
      question: "Can I integrate with other business tools?",
      answer: "Yes, we offer seamless integrations with popular business tools including QuickBooks, Xero, Salesforce, and many others. Our API also allows for custom integrations to fit your specific workflow needs."
    },
    {
      question: "What security measures do you have in place?",
      answer: "We employ bank-level security with 256-bit SSL encryption, regular security audits, multi-factor authentication, and comply with SOC 2 Type II standards. Your data is backed up daily and stored in secure, redundant servers."
    }
  ];

  return (
    <section className="px-[16px] md:px-[36px] py-[48px] md:py-[96px] pt-[48px] md:pt-[96px] pb-[0px]">
      <div className="w-full mx-auto">
        <ScrollAnimation>
          <div className="flex flex-col items-center mb-12 text-center">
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
              className="text-[28px] md:text-[42px] leading-[32px] md:leading-[50.4px]"
              style={{
                fontWeight: 600,
                color: '#1B3B6F'
              }}
            >
              We are here to help.
            </h2>

            {/* Subheading */}
            <p 
              className="text-[16px] md:text-[18px] leading-[24px] md:leading-[28.8px]"
              style={{
                fontWeight: 400,
                color: '#5A6B87'
              }}
            >
              FAQ's designed to provide the information you need.
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="max-w-[860px] mx-auto w-full">
            <Accordion type="multiple" defaultValue={[]} className="flex flex-col gap-[12px]">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-white relative rounded-[12px] shrink-0 w-full border-none"
                >
                  <div aria-hidden="true" className="absolute border-[#d8e5f3] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[12px]" />
                  <AccordionTrigger 
                    className="group [&>div:last-child]:hidden p-[12px] hover:no-underline"
                  >
                    <div className="content-stretch flex gap-[8px] items-start w-full">
                      <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0">
                        <p className="basis-0 font-['Outfit'] font-medium grow leading-[25.714px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[18px] text-left">
                          {faq.question}
                        </p>
                      </div>
                      <div className="content-stretch flex items-start justify-center pb-0 pt-[6px] px-0 relative shrink-0">
                        <div className="bg-[#1b3b6f] content-stretch flex items-center justify-center p-[4px] relative rounded-[219112px] shrink-0">
                          <div className="relative shrink-0 size-[15.999px]">
                            <svg className="block size-full transition-transform duration-200 group-data-[state=open]:rotate-180" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                              <g id="Chevron">
                                <path d={svgPaths.p80eef00} id="Vector" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33322" />
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent 
                    className="px-[12px] pb-[12px] pt-0"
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