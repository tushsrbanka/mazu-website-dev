import { ArrowRight } from 'lucide-react';
import { ScrollAnimation } from './ScrollAnimation';

export function CTAGSTInvoicing() {
  return (
    <section className="px-3 py-[96px] pt-[96px] pr-[16px] pb-[48px] pl-[16px]">
      <ScrollAnimation>
        <div 
          className="w-fit md:w-auto container mx-auto max-w-fit straight-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(239, 243, 247, 0.85) 0%, rgba(248, 246, 254, 0.85) 100%)',
            padding: '32px 12px',
            borderRadius: '24px'
          }}
        >
          {/* Main Content */}
          <div className="w-full md:w-auto flex flex-col items-center text-center mb-12">
            {/* Heading and Subtext Frame */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '40px' }}>
              <h2
                className="text-[28px] md:text-[42px] leading-[32px] md:leading-[50.4px] w-full max-w-none md:max-w-[800px]"
                style={{
                  fontWeight: 600,
                  color: '#1B3B6F'
                }}
              >
                Start Creating GST-compliant Invoices today
              </h2>
              <p
                className="text-[16px] md:text-[18px] leading-[24px] md:leading-[28.8px]"
                style={{
                  fontWeight: 400,
                  color: '#5A6B87',
                  maxWidth: '700px'
                }}
              >
                Generate professional E-Invooices with IRN, QR Codes and E-Way Bills in seconds. Stay 100% GST complient effortlessly.
              </p>
            </div>

            {/* CTA Button */}
            <button
              className="w-full md:w-auto flex items-center justify-center gap-3 transition-all duration-300"
              style={{
                backgroundColor: '#2860CC',
                color: '#ffffff',
                fontSize: '18px',
                fontWeight: 500,
                borderRadius: '8px',
                paddingLeft: '12px',
                paddingRight: '12px',
                paddingTop: '12px',
                paddingBottom: '12px',
                border: '12px',
                cursor: 'pointer',
                transform: 'translateY(0)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Start Invoicing for Free
              <ArrowRight size={20} />
            </button>

            {/* Fine Print */}
            <div 
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '8px',
                marginTop: '20px'
              }}
            >
              <p
                style={{
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#1B3B6F',
                  margin: 0,
                  lineHeight: '120%'
                }}
              >
                No credit card required
              </p>
              <span
                style={{
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#1B3B6F'
                }}
              >
                |
              </span>
              <p
                style={{
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#1B3B6F',
                  margin: 0,
                  lineHeight: '120%'
                }}
              >
                100% GST Complient
              </p>
              <span
                style={{
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#1B3B6F'
                }}
              >
                |
              </span>
              <p
                style={{
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#1B3B6F',
                  margin: 0,
                  lineHeight: '120%'
                }}
              >
                Instant Setup
              </p>
            </div>
          </div>
        </div>
      </ScrollAnimation>
    </section>
  );
}