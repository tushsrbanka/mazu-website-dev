import { useState } from 'react';
import svgPaths from '../imports/svg-25zd5bgug3';
import { ScrollAnimation } from './ScrollAnimation';

const templates = [
  { id: 1, name: 'Modern Blue', type: 'modern-blue' },
  { id: 2, name: 'Professional', type: 'professional' },
  { id: 3, name: 'Minimal', type: 'minimal' },
  { id: 4, name: 'Classic', type: 'classic' },
  { id: 5, name: 'Bold', type: 'bold' },
  { id: 6, name: 'Elegant', type: 'elegant' }
];

const TemplateCard = ({ template }: { template: typeof templates[0] }) => {
  const renderTemplate = () => {
    switch (template.type) {
      case 'modern-blue':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', height: '100%' }}>
            {/* Header */}
            <div style={{ backgroundColor: '#2860CC', padding: '8px', borderRadius: '4px' }}>
              <div style={{ fontSize: '8px', fontWeight: 600, color: '#FFFFFF' }}>COMPANY NAME</div>
            </div>
            {/* Invoice Title */}
            <div style={{ fontSize: '7px', fontWeight: 600, color: '#1B3B6F', marginTop: '4px' }}>INVOICE</div>
            {/* Details */}
            <div style={{ display: 'flex', gap: '4px', fontSize: '5px', color: '#5A6B87' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500 }}>Bill To:</div>
                <div>Client Name</div>
                <div>Address</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div>#INV-001</div>
                <div>15 Oct 2025</div>
              </div>
            </div>
            {/* Table */}
            <div style={{ marginTop: '6px', flex: 1 }}>
              <div style={{ backgroundColor: '#E8F0FE', padding: '3px', fontSize: '5px', fontWeight: 500 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Item</span>
                  <span>Amount</span>
                </div>
              </div>
              <div style={{ padding: '3px', fontSize: '5px', borderBottom: '0.5px solid #E5E7EB' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Service 1</span>
                  <span>₹1000</span>
                </div>
              </div>
              <div style={{ padding: '3px', fontSize: '5px', borderBottom: '0.5px solid #E5E7EB' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Service 2</span>
                  <span>₹2000</span>
                </div>
              </div>
            </div>
            {/* Total */}
            <div style={{ backgroundColor: '#2860CC', padding: '4px', borderRadius: '3px', marginTop: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '6px', fontWeight: 600, color: '#FFFFFF' }}>
                <span>TOTAL</span>
                <span>₹3000</span>
              </div>
            </div>
          </div>
        );

      case 'professional':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', height: '100%' }}>
            {/* Header */}
            <div style={{ borderBottom: '2px solid #1B3B6F', paddingBottom: '6px' }}>
              <div style={{ fontSize: '9px', fontWeight: 600, color: '#1B3B6F' }}>Professional Co.</div>
              <div style={{ fontSize: '5px', color: '#5A6B87' }}>Business Address</div>
            </div>
            {/* Title */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '8px', fontWeight: 600, color: '#1B3B6F' }}>TAX INVOICE</div>
              <div style={{ fontSize: '5px', color: '#5A6B87' }}>#INV-2025-001</div>
            </div>
            {/* Client Info */}
            <div style={{ backgroundColor: '#F5F7FA', padding: '6px', borderRadius: '3px', fontSize: '5px' }}>
              <div style={{ fontWeight: 500, color: '#1B3B6F', marginBottom: '2px' }}>BILL TO:</div>
              <div style={{ color: '#5A6B87' }}>Client Company Ltd.</div>
              <div style={{ color: '#5A6B87' }}>Client Address Line</div>
            </div>
            {/* Items */}
            <div style={{ flex: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 40px', gap: '4px', fontSize: '5px', color: '#5A6B87', padding: '3px 0', borderBottom: '1px solid #E5E7EB' }}>
                <div style={{ fontWeight: 500 }}>Description</div>
                <div style={{ textAlign: 'right', fontWeight: 500 }}>Amount</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 40px', gap: '4px', fontSize: '5px', padding: '3px 0' }}>
                <div>Consulting Services</div>
                <div style={{ textAlign: 'right' }}>₹5,000</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 40px', gap: '4px', fontSize: '5px', padding: '3px 0' }}>
                <div>Development Work</div>
                <div style={{ textAlign: 'right' }}>₹15,000</div>
              </div>
            </div>
            {/* Total */}
            <div style={{ borderTop: '2px solid #1B3B6F', paddingTop: '4px', marginTop: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '7px', fontWeight: 600, color: '#1B3B6F' }}>
                <span>TOTAL</span>
                <span>₹20,000</span>
              </div>
            </div>
          </div>
        );

      case 'minimal':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', height: '100%', padding: '4px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontSize: '10px', fontWeight: 600, color: '#1B3B6F' }}>MINIMAL</div>
              <div style={{ textAlign: 'right', fontSize: '5px', color: '#5A6B87' }}>
                <div>Invoice #001</div>
                <div>15/10/2025</div>
              </div>
            </div>
            {/* From/To */}
            <div style={{ fontSize: '5px', color: '#5A6B87' }}>
              <div style={{ marginBottom: '4px' }}>
                <div style={{ fontWeight: 500, color: '#1B3B6F' }}>From:</div>
                <div>Your Company</div>
              </div>
              <div>
                <div style={{ fontWeight: 500, color: '#1B3B6F' }}>To:</div>
                <div>Client Name</div>
              </div>
            </div>
            {/* Items */}
            <div style={{ flex: 1, fontSize: '5px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid #E5E7EB' }}>
                <span>Item Description</span>
                <span>₹1,500</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid #E5E7EB' }}>
                <span>Another Item</span>
                <span>₹2,500</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid #E5E7EB' }}>
                <span>Final Item</span>
                <span>₹1,000</span>
              </div>
            </div>
            {/* Total */}
            <div style={{ fontSize: '7px', fontWeight: 600, display: 'flex', justifyContent: 'space-between', color: '#1B3B6F', marginTop: 'auto' }}>
              <span>Total</span>
              <span>₹5,000</span>
            </div>
          </div>
        );

      case 'classic':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', height: '100%', border: '2px solid #1B3B6F', padding: '8px' }}>
            {/* Header */}
            <div style={{ textAlign: 'center', borderBottom: '1px solid #1B3B6F', paddingBottom: '6px' }}>
              <div style={{ fontSize: '9px', fontWeight: 600, color: '#1B3B6F' }}>CLASSIC BUSINESS</div>
              <div style={{ fontSize: '5px', color: '#5A6B87' }}>EST. 2020</div>
            </div>
            {/* Invoice Info */}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '5px' }}>
              <div>
                <div style={{ fontWeight: 600, color: '#1B3B6F' }}>INVOICE</div>
                <div style={{ color: '#5A6B87' }}>No: 2025-001</div>
              </div>
              <div style={{ textAlign: 'right', color: '#5A6B87' }}>
                <div>Date: 15/10/2025</div>
                <div>Due: 30/10/2025</div>
              </div>
            </div>
            {/* Client */}
            <div style={{ fontSize: '5px', backgroundColor: '#F9FAFB', padding: '4px', borderRadius: '2px' }}>
              <div style={{ fontWeight: 600, color: '#1B3B6F' }}>BILLED TO:</div>
              <div style={{ color: '#5A6B87' }}>Client Company</div>
              <div style={{ color: '#5A6B87' }}>123 Street Name</div>
            </div>
            {/* Items */}
            <div style={{ flex: 1, fontSize: '5px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2px', padding: '2px', backgroundColor: '#1B3B6F', color: '#FFFFFF', fontWeight: 500 }}>
                <div>DESCRIPTION</div>
                <div style={{ textAlign: 'right' }}>AMOUNT</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2px', padding: '2px', borderBottom: '0.5px solid #E5E7EB' }}>
                <div>Product/Service A</div>
                <div style={{ textAlign: 'right' }}>₹3,000</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2px', padding: '2px', borderBottom: '0.5px solid #E5E7EB' }}>
                <div>Product/Service B</div>
                <div style={{ textAlign: 'right' }}>₹2,000</div>
              </div>
            </div>
            {/* Total */}
            <div style={{ fontSize: '6px', fontWeight: 600, display: 'flex', justifyContent: 'space-between', padding: '4px', backgroundColor: '#F9FAFB', color: '#1B3B6F', marginTop: 'auto' }}>
              <span>GRAND TOTAL</span>
              <span>₹5,000</span>
            </div>
          </div>
        );

      case 'bold':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
            {/* Header */}
            <div style={{ backgroundColor: '#EC4899', color: '#FFFFFF', padding: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '10px', fontWeight: 600 }}>BOLD DESIGNS</div>
              <div style={{ fontSize: '5px' }}>Creative Studio</div>
            </div>
            {/* Body */}
            <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              {/* Info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '5px' }}>
                <div>
                  <div style={{ fontWeight: 600, color: '#EC4899' }}>INVOICE</div>
                  <div style={{ color: '#5A6B87' }}>#INV-2025-042</div>
                </div>
                <div style={{ textAlign: 'right', color: '#5A6B87' }}>
                  <div>Oct 15, 2025</div>
                </div>
              </div>
              {/* Client */}
              <div style={{ fontSize: '5px', color: '#5A6B87' }}>
                <div style={{ fontWeight: 600, color: '#1B3B6F' }}>Client:</div>
                <div>ABC Corporation</div>
              </div>
              {/* Items */}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '5px', padding: '3px', backgroundColor: '#FCE7F3', borderRadius: '2px', marginBottom: '3px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 500 }}>
                    <span>Design Services</span>
                    <span>₹8,000</span>
                  </div>
                </div>
                <div style={{ fontSize: '5px', padding: '3px', backgroundColor: '#FCE7F3', borderRadius: '2px', marginBottom: '3px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 500 }}>
                    <span>Consultation</span>
                    <span>₹2,000</span>
                  </div>
                </div>
              </div>
              {/* Total */}
              <div style={{ backgroundColor: '#EC4899', color: '#FFFFFF', padding: '6px', borderRadius: '3px', marginTop: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '7px', fontWeight: 600 }}>
                  <span>TOTAL</span>
                  <span>₹10,000</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'elegant':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', height: '100%', padding: '8px', border: '1px solid #8B5CF6', borderRadius: '4px' }}>
            {/* Header */}
            <div style={{ textAlign: 'center', paddingBottom: '6px', borderBottom: '2px solid #8B5CF6' }}>
              <div style={{ fontSize: '9px', fontWeight: 600, color: '#8B5CF6', fontStyle: 'italic' }}>Elegant Solutions</div>
              <div style={{ fontSize: '5px', color: '#5A6B87' }}>Premium Services</div>
            </div>
            {/* Invoice Details */}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '5px', padding: '4px', backgroundColor: '#F3E8FF', borderRadius: '3px' }}>
              <div>
                <div style={{ fontWeight: 600, color: '#8B5CF6' }}>Invoice #</div>
                <div style={{ color: '#5A6B87' }}>2025-0315</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 600, color: '#8B5CF6' }}>Date</div>
                <div style={{ color: '#5A6B87' }}>Oct 15, 2025</div>
              </div>
            </div>
            {/* Client Info */}
            <div style={{ fontSize: '5px' }}>
              <div style={{ fontWeight: 600, color: '#8B5CF6', marginBottom: '2px' }}>Bill To:</div>
              <div style={{ color: '#5A6B87' }}>Premium Client Ltd.</div>
              <div style={{ color: '#5A6B87' }}>Business District</div>
            </div>
            {/* Services */}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '5px', display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: '1px solid #E9D5FF' }}>
                <span style={{ color: '#5A6B87' }}>Premium Service A</span>
                <span style={{ color: '#1B3B6F' }}>₹12,000</span>
              </div>
              <div style={{ fontSize: '5px', display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: '1px solid #E9D5FF' }}>
                <span style={{ color: '#5A6B87' }}>Premium Service B</span>
                <span style={{ color: '#1B3B6F' }}>₹8,000</span>
              </div>
            </div>
            {/* Total */}
            <div style={{ borderTop: '2px solid #8B5CF6', paddingTop: '4px', marginTop: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '7px', fontWeight: 600, color: '#8B5CF6' }}>
                <span>TOTAL AMOUNT</span>
                <span>₹20,000</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className="flex-shrink-0 w-[200px] h-[280px]"
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        padding: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
      }}
    >
      {renderTemplate()}
    </div>
  );
};

export function Templates() {
  const [isHovered, setIsHovered] = useState(false);
  
  // Double the templates array for seamless infinite scroll
  const doubledTemplates = [...templates, ...templates, ...templates];

  return (
    <section className="px-[16px] md:px-[36px] py-12 md:py-24 pt-[48px] md:pt-[96px] pb-[0px]">
      <ScrollAnimation>
        <div className="flex flex-col items-center text-center w-full mx-auto">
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
          Templates
        </div>

        {/* Text Frame */}
        <div className="flex flex-col" style={{ gap: '4px', marginBottom: '32px' }}>
          {/* Heading */}
          <h2 
            className="text-[28px] md:text-[42px] leading-[32px] md:leading-[50.4px]"
            style={{
              fontWeight: 600,
              color: '#1B3B6F'
            }}
          >
            Voucher-Specific Templates
          </h2>

          {/* Subheading */}
          <p 
            className="text-[16px] md:text-[18px] leading-[24px] md:leading-[28.8px]"
            style={{
              fontWeight: 400,
              color: '#5A6B87'
            }}
          >
            Professionally designed, GST-ready templates — tailored to your business.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col items-start text-left" style={{ gap: '24px' }}>
            {/* Main Text */}
            <h3 className="hidden md:block text-[24px] md:text-[32px] text-center md:text-left" style={{ fontWeight: 400, color: '#1B3B6F', lineHeight: '120%' }}>
              Choose a template that{' '}
              <span style={{ color: '#2860CC' }}>suits your business style</span>
            </h3>

            {/* Features Box - Desktop Only */}
            <div className="hidden md:flex flex-col" style={{ gap: '24px' }}>
              {/* Top Row - Multiple Templates and Flexible Customization */}
              <div className="flex flex-wrap" style={{ gap: '12px' }}>
                {/* Multiple Templates */}
                <div 
                  className="w-full md:w-auto"
                  style={{
                    backgroundColor: '#F5F9FF',
                    borderRadius: '8px',
                    padding: '8px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    alignItems: 'center',
                    minWidth: '150px'
                  }}
                >
                  <p style={{ fontSize: '24px', fontWeight: 500, color: '#132E62', textAlign: 'center' }}>
                    Multiple
                  </p>
                  <p style={{ fontSize: '16px', fontWeight: 400, color: '#615F5F', textTransform: 'capitalize', textAlign: 'center' }}>
                    Templates
                  </p>
                </div>

                {/* Flexible Customization */}
                <div 
                  className="w-full md:w-auto"
                  style={{
                    backgroundColor: '#F5F9FF',
                    borderRadius: '8px',
                    padding: '8px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    alignItems: 'center',
                    minWidth: '150px'
                  }}
                >
                  <p style={{ fontSize: '24px', fontWeight: 500, color: '#132E62', textAlign: 'center' }}>
                    Flexible
                  </p>
                  <p style={{ fontSize: '16px', fontWeight: 400, color: '#615F5F', textTransform: 'capitalize', textAlign: 'center' }}>
                    Customization
                  </p>
                </div>
              </div>

              {/* Bullet Points Grid - 5 items in 2 columns */}
              <div className="grid grid-cols-2" style={{ gap: '8px', maxWidth: 'fit-content' }}>
                {[
                  'Invoice',
                  'Proforma',
                  'Quotation',
                  'Sale Order',
                  'Delivery Challan'
                ].map((text, index) => (
                  <div 
                    key={index}
                    className="h-[44px] md:h-auto"
                    style={{
                      backgroundColor: '#F9F7FD',
                      borderRadius: '8px',
                      padding: '8px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      minWidth: '180px'
                    }}
                  >
                    <div style={{ width: '8px', height: '6px', position: 'relative', flexShrink: 0 }}>
                      <svg 
                        style={{ 
                          width: '10px', 
                          height: '8px',
                          position: 'absolute',
                          left: '-1px',
                          top: '-1px'
                        }} 
                        fill="none" 
                        viewBox="0 0 10 8"
                      >
                        <path 
                          d={svgPaths.p389868c0} 
                          stroke="#6A11CB" 
                          strokeWidth="1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <p style={{ 
                      fontSize: '18px', 
                      color: '#6A11CB',
                      whiteSpace: 'nowrap',
                      letterSpacing: '-0.32px',
                      lineHeight: '1.3'
                    }}>
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Only - Scrolling Templates */}
            <div 
              className="flex md:!hidden"
              style={{
                backgroundColor: '#F4F7FB',
                borderRadius: '16px',
                minHeight: '400px',
                width: '100%',
                overflow: 'hidden',
                position: 'relative',
                alignItems: 'center',
                padding: '32px 0'
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <style>
                {`
                  @keyframes scroll-templates-mobile {
                    0% {
                      transform: translateX(0);
                    }
                    100% {
                      transform: translateX(-${templates.length * 220}px);
                    }
                  }
                  
                  .templates-scroll-mobile {
                    animation: scroll-templates-mobile 40s linear infinite;
                  }
                  
                  .templates-scroll-mobile.paused {
                    animation-play-state: paused;
                  }
                `}
              </style>
              <div
                className={`templates-scroll-mobile ${isHovered ? 'paused' : ''}`}
                style={{
                  display: 'flex',
                  gap: '20px',
                  paddingLeft: '20px',
                  paddingRight: '20px'
                }}
              >
                {doubledTemplates.map((template, index) => (
                  <TemplateCard key={`${template.id}-mobile-${index}`} template={template} isHovered={isHovered} />
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <button
              className="w-full md:w-auto transition-opacity hover:opacity-80 text-[18px] md:text-[16px] font-medium md:font-normal"
              style={{
                backgroundColor: '#2860CC',
                border: 'none',
                color: '#FFFFFF',
                borderRadius: '8px',
                paddingLeft: '12px',
                paddingRight: '12px',
                paddingTop: '12px',
                paddingBottom: '12px'
              }}
            >
              Create free invoices
            </button>
          </div>

          {/* Right Content - Scrolling Templates (Desktop Only) */}
          <div 
            className="hidden lg:flex"
            style={{
              backgroundColor: '#F4F7FB',
              borderRadius: '16px',
              minHeight: '400px',
              width: '100%',
              overflow: 'hidden',
              position: 'relative',
              alignItems: 'center',
              padding: '32px 0'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <style>
              {`
                @keyframes scroll-templates {
                  0% {
                    transform: translateX(0);
                  }
                  100% {
                    transform: translateX(-${templates.length * 220}px);
                  }
                }
                
                .templates-scroll {
                  animation: scroll-templates 20s linear infinite;
                }
                
                .templates-scroll.paused {
                  animation-play-state: paused;
                }
              `}
            </style>
            <div
              className={`templates-scroll ${isHovered ? 'paused' : ''}`}
              style={{
                display: 'flex',
                gap: '20px',
                paddingLeft: '20px',
                paddingRight: '20px'
              }}
            >
              {doubledTemplates.map((template, index) => (
                <TemplateCard key={`${template.id}-${index}`} template={template} isHovered={isHovered} />
              ))}
            </div>
          </div>
        </div>
      </div>
      </ScrollAnimation>
    </section>
  );
}