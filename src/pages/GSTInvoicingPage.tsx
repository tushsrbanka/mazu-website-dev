import { Hero } from '../components/Hero';
import { ScrollAnimation } from '../components/ScrollAnimation';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { FAQGSTInvoicing } from '../components/FAQGSTInvoicing';
import { CTAGSTInvoicing } from '../components/CTAGSTInvoicing';
import { MobileGSTInvoicing } from '../components/MobileGSTInvoicing';
import { useIsMobile } from '../components/ui/use-mobile';
import invoiceImage from 'figma:asset/invoice-screenshot.png';
import qrCodeImage from 'figma:asset/qr-code-invoice.png';
import ewayBillImage from 'figma:asset/eway-bill.png';
import newInvoiceImage from 'figma:asset/a71b223641c72991c907b4d29333fc3fbfb00aa8.png';
import eInvoiceImage from 'figma:asset/efbc3e169298a5dbf758f8ede01a4dcb113f6738.png';
import newEwayBillImage from 'figma:asset/c90c6b16e1a6e8c7e36fdf81df8f5cce87a4d779.png';
import uploadedInvoiceImage from 'figma:asset/b89cfa89199fe40d8ca5cce3c9b1fcc97421a7d0.png';
import templateImage from 'figma:asset/c253d80e18daec12f72e8df60d60cf60d60cf60d40cab05.png';
import quotationImage from 'figma:asset/9e6c2c8bbdad7a43ee92a2f07e2fb6a4e2aac2fb.png';
import softwareTemplateImage from 'figma:asset/95f3b78c8c32c9552b2a00776a1b0a839bc40a5e.png';
import newSoftwareTemplateImage from 'figma:asset/1e2c70b81cc2ebf94ab54d46e4cd3e6e56c91fd5.png';
import hsnSacImage from 'figma:asset/7f54eb29e89a2bcf821d4afda3b1dc13128e80a2.png';
import taxCalculationImage from 'figma:asset/cd4a7c4d931f1fff0bb1f61fe2c3990c2db13f7a.png';
import newTaxCalculationImage from 'figma:asset/e51e93aa52f84db6cf3b21dd8aab31dc56e7fd1d.png';
import autoTaxCalculationImage from 'figma:asset/b0d383335a950ab5c4be7045caf4f202cafd1189.png';

export function GSTInvoicingPage() {
  const isMobile = useIsMobile();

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

  const features = [
    {
      number: 1,
      title: 'All-in-one Generator',
      titleHighlight: 'for invoice, sales order, quotation, proforma and DC',
      description: 'Generate detailed quotes, attach additional documents, and set expiry dates so that customers can review and approve them quickly.',
      imageUrl: 'https://user-gen-media-assets.s3.amazonaws.com/seedream_images/43470b6d-b037-4b86-a083-b2395bb95600.png'
    },
    {
      number: 2,
      title: 'One-click',
      titleHighlight: 'e-invoice generation with IRN & QR codes',
      description: 'Give your customers the power to accept, decline, or negotiate the terms of your quotes directly through a secure customer portal.',
      imageUrl: 'https://images.unsplash.com/photo-1707723035283-f4e191287e16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwc2lnbmF0dXJlJTIwcXIlMjBjb2RlfGVufDF8fHx8MTc2MjUwMDA2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      number: 3,
      title: 'Instant',
      titleHighlight: 'e-way bill',
      description: 'Quickly convert accepted quotes to invoices in a single click. You can either manually do this or automate the entire process with Zoho Invoice.',
      imageUrl: featureImages[0].src
    },
    {
      number: 4,
      title: 'Send Invoices Easily —',
      titleHighlight: 'WhatsApp, Email & Payment Links',
      description: 'Share invoices instantly through WhatsApp or Email with built-in payment links. Make it easier for customers to receive, view, and pay — all in one click.',
      imageUrl: featureImages[1].src
    },
    {
      number: 5,
      title: 'Customizable',
      titleHighlight: 'Professional Templates',
      description: 'Easily customize layouts, colors, and branding to match your company\'s identity — no design skills needed.',
      imageUrl: featureImages[2].src
    },
    {
      number: 6,
      title: 'Automatic Tax Calculations',
      titleHighlight: 'with HSN & SAC Support',
      description: 'Mazu automatically calculates GST and applies the correct HSN or SAC codes based on your products and services. Avoid manual errors and ensure every invoice is accurate, compliant, and ready for filing.',
      imageUrl: featureImages[3].src
    }
  ];

  if (isMobile) {
    return <MobileGSTInvoicing />;
  }

  return (
    <>
      <Hero 
        heading="Simplify Your GST Invoicing"
        subheading="Generate fully compliant e-invoices instantly, complete with IRN, QR codes, and automatic, integrated e-way bill generation—all from a single, seamless platform."
        showAnimatedText={false}
        showBadges={false}
        showInputFields={false}
        showDevicesOnRight={false}
        showDevicesInCTA={true}
        showHeroImage={false}
        centerAlign={true}
        featureImages={featureImages}
        showPhoneFrames={true}
      />
      
      {/* Features Section */}
      <section className="px-[16px] md:px-[36px] py-12 md:py-24 pt-[48px] md:pt-[96px] pb-[0px]">
        <ScrollAnimation>
          <div className="w-full mx-auto">
            {/* Tag */}
            <div className="flex justify-center">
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
                Features
              </div>
            </div>

            {/* Features List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
              {/* Feature 1 - All-in-one Generator */}
              <ScrollAnimation>
                <div 
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{ 
                    gap: '32px',
                    alignItems: 'center'
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div className="text-center md:text-left" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Title */}
                    <h3 className="text-[24px] md:text-[32px]" style={{ color: '#2860CC', lineHeight: '1.3' }}>
                      All-in-one Generator{' '}
                      <span style={{ color: '#1B3B6F' }}>
                        for invoice, sales order, quotation, proforma and DC
                      </span>
                    </h3>

                    {/* Description */}
                    <p className="text-[16px] md:text-[16px]" style={{ color: '#757D8E', lineHeight: '1.6' }}>
                      Generate detailed quotes, attach additional documents, and set expiry dates so that customers can review and approve them quickly.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div 
                    style={{
                      backgroundColor: '#F3F6FC',
                      borderRadius: '16px',
                      padding: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <ImageWithFallback
                      src={newInvoiceImage}
                      alt="All-in-one Generator for invoice, sales order, quotation, proforma and DC"
                      style={{
                        width: '100%',
                        maxWidth: '300px',
                        height: 'auto',
                        borderRadius: '12px',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 2 - One-click e-invoice */}
              <ScrollAnimation>
                <div 
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{ 
                    gap: '32px',
                    alignItems: 'center'
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div className="text-center md:text-left" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Title */}
                    <h3 className="text-[24px] md:text-[32px]" style={{ color: '#2860CC', lineHeight: '1.3' }}>
                      One-click{' '}
                      <span style={{ color: '#1B3B6F' }}>
                        e-invoice generation with IRN & QR codes
                      </span>
                    </h3>

                    {/* Description */}
                    <p className="text-[16px] md:text-[16px]" style={{ color: '#757D8E', lineHeight: '1.6' }}>
                      Give your customers the power to accept, decline, or negotiate the terms of your quotes directly through a secure customer portal.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div 
                    style={{
                      backgroundColor: '#F3F6FC',
                      borderRadius: '16px',
                      padding: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <ImageWithFallback
                      src={eInvoiceImage}
                      alt="One-click e-invoice generation with IRN & QR codes"
                      style={{
                        width: '100%',
                        maxWidth: '300px',
                        height: 'auto',
                        borderRadius: '12px',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 3 - Instant e-way bill (duplicates) */}
              <ScrollAnimation>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
                  <div 
                    className="grid grid-cols-1 lg:grid-cols-2"
                    style={{ 
                      gap: '32px',
                      alignItems: 'center'
                    }}
                  >
                    {/* Left Side - Text Content */}
                    <div className= "text-center md:text-left" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {/* Title */}
                      <h3 className="text-[24px] md:text-[32px]" style={{ color: '#2860CC', lineHeight: '1.3' }}>
                        Instant{' '}
                        <span style={{ color: '#1B3B6F' }}>
                          e-way bill
                        </span>
                      </h3>

                      {/* Description */}
                      <p className="text-[16px] md:text-[16px]" style={{ color: '#757D8E', lineHeight: '1.6' }}>
                        Quickly convert accepted quotes to invoices in a single click. You can either manually do this or automate the entire process with Zoho Invoice.
                      </p>
                    </div>

                    {/* Right Side - Image */}
                    <div 
                      style={{
                        backgroundColor: '#F3F6FC',
                        borderRadius: '16px',
                        padding: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <ImageWithFallback
                        src={newEwayBillImage}
                        alt="Instant e-way bill"
                        style={{
                          width: '100%',
                          maxWidth: '300px',
                          height: 'auto',
                          borderRadius: '12px',
                          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                    </div>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 4 - Send Invoices via WhatsApp */}
              <ScrollAnimation>
                <div 
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{ 
                    gap: '32px',
                    alignItems: 'center'
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div className="text-center md:text-left" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Title */}
                    <h3 className="text-[24px] md:text-[32px]" style={{ color: '#2860CC', lineHeight: '1.3' }}>
                      Send Invoices Easily —{' '}
                      <span style={{ color: '#1B3B6F' }}>
                        WhatsApp, Email & Payment Links
                      </span>
                    </h3>

                    {/* Description */}
                    <p className="text-[16px] md:text-[16px]" style={{ color: '#757D8E', lineHeight: '1.6' }}>
                      Share invoices instantly through WhatsApp or Email with built-in payment links. Make it easier for customers to receive, view, and pay — all in one click.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div 
                    style={{
                      backgroundColor: '#F3F6FC',
                      borderRadius: '16px',
                      padding: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <ImageWithFallback
                      src={uploadedInvoiceImage}
                      alt="Send Invoices via WhatsApp"
                      style={{
                        width: '100%',
                        maxWidth: '300px',
                        height: 'auto',
                        borderRadius: '12px',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 5 - Customizable Templates */}
              <ScrollAnimation>
                <div 
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{ 
                    gap: '32px',
                    alignItems: 'center'
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div className="text-center md:text-left" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Title */}
                    <h3 className="text-[24px] md:text-[32px]" style={{ color: '#2860CC', lineHeight: '1.3' }}>
                      Customizable{' '}
                      <span style={{ color: '#1B3B6F' }}>
                        Professional Teplate
                      </span>
                    </h3>

                    {/* Description */}
                    <p className="text-[16px] md:text-[16px]" style={{ color: '#757D8E', lineHeight: '1.6' }}>
                      Easily customize layouts, colors, and branding to match your company's identity — no design skills needed.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div 
                    style={{
                      backgroundColor: '#F3F6FC',
                      borderRadius: '16px',
                      padding: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <ImageWithFallback
                      src={softwareTemplateImage}
                      alt="Customizable Templates"
                      style={{
                        width: '100%',
                        maxWidth: '300px',
                        height: 'auto',
                        borderRadius: '12px',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 6 - Automatic Tax Calculations */}
              <ScrollAnimation>
                <div 
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{ 
                    gap: '32px',
                    alignItems: 'center'
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div className="text-center md:text-left" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Title */}
                    <h3 className="text-[24px] md:text-[32px]" style={{ color: '#2860CC', lineHeight: '1.3' }}>
                      Automatic Tax Calculations{' '}
                      <span style={{ color: '#1B3B6F' }}>
                        with HSN & SAC Support
                      </span>
                    </h3>

                    {/* Description */}
                    <p className="text-[16px] md:text-[16px]" style={{ color: '#757D8E', lineHeight: '1.6' }}>
                      Mazu automatically calculates GST and applies the correct HSN or SAC codes based on your products and services. Avoid manual errors and ensure every invoice is accurate, compliant, and ready for filing.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div 
                    style={{
                      backgroundColor: '#F3F6FC',
                      borderRadius: '16px',
                      padding: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <ImageWithFallback
                      src={autoTaxCalculationImage}
                      alt="Automatic Tax Calculations with HSN & SAC Support"
                      style={{
                        width: '100%',
                        maxWidth: '300px',
                        height: 'auto',
                        borderRadius: '12px',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </ScrollAnimation>
      </section>

      <FAQGSTInvoicing />
      <CTAGSTInvoicing />
    </>
  );
}