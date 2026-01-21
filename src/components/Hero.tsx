import { LeftFrame } from './LeftFrame';
import { ScrollAnimation } from './ScrollAnimation';
import { Devices } from './Devices';
import heroImage from 'figma:asset/6b09868293737356e91db4122b997b12cee72ea2.png';
import { ImageWithFallback } from './figma/ImageWithFallback';
import PhoneFrame1 from '../imports/PhoneFrame1';
import PhoneFrame2 from '../imports/PhoneFrame2';
import PhoneFrame3 from '../imports/PhoneFrame3';
import PhoneFrame4 from '../imports/PhoneFrame4';
import phoneFrameImage from 'figma:asset/f8be110b9d27973e1135f5323f734ed8f0466904.png';
import invoiceGeneratorImage from 'figma:asset/2c1a5825c95301ce62ead13835c6d3be8eccbe8a.png';

interface HeroProps {
  heading?: string;
  subheading?: string;
  showAnimatedText?: boolean;
  showBadges?: boolean;
  showInputFields?: boolean;
  showDevicesOnRight?: boolean;
  showDevicesInCTA?: boolean;
  showHeroImage?: boolean;
  centerAlign?: boolean;
  featureImages?: Array<{ src: string; alt: string }>;
  showPhoneFrames?: boolean;
  maxWidth800?: boolean;
  headingMaxWidth800?: boolean;
  subheadingMaxWidth900?: boolean;
  buttonWidth300?: boolean;
  isInvoiceGeneratorPage?: boolean;
}

export function Hero({ heading, subheading, showAnimatedText, showBadges, showInputFields, showDevicesOnRight = true, showDevicesInCTA = false, showHeroImage = true, centerAlign = false, featureImages, showPhoneFrames, maxWidth800 = false, headingMaxWidth800 = false, subheadingMaxWidth900 = false, buttonWidth300 = false, isInvoiceGeneratorPage = false }: HeroProps) {
  return (
    <section className="px-[16px] md:px-[16px] py-12 md:py-24 md:pt-[24px] pb-[0px] pt-[24px] pr-[16px] pl-[16px]">
      <ScrollAnimation>
        <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-24 w-full mx-auto">
          {/* Left Frame */}
          <div className="flex-1 gap-32 w-full">
            <LeftFrame 
              heading={heading} 
              subheading={subheading} 
              showAnimatedText={showAnimatedText}
              showBadges={showBadges}
              showInputFields={showInputFields}
              showDevicesInCTA={showDevicesInCTA}
              centerAlign={centerAlign}
              featureImages={featureImages}
              maxWidth800={maxWidth800}
              headingMaxWidth800={headingMaxWidth800}
              subheadingMaxWidth900={subheadingMaxWidth900}
              buttonWidth300={buttonWidth300}
            />
            
            
          </div>

          {/* Right Image */}
          {showHeroImage && (
            <div className="flex-1 flex flex-col items-end gap-4 w-full">
              <div 
                className="relative w-full"
                style={{
                  maskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)'
                }}
              >
                <img 
                  src={heroImage} 
                  alt="Invoice Creation Interface" 
                  className="hidden md:block"
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
              
              {/* Download Buttons */}
              {showDevicesOnRight && <Devices centerAlign={centerAlign} />}
              
              {/* Feature Images - Only displayed when featureImages prop is provided */}
              {featureImages && featureImages.length > 0 && (
                <div className="w-full flex flex-col gap-3 mt-6">
                  {featureImages.map((image, index) => (
                    <div 
                      key={index}
                      className="relative w-full h-[120px] rounded-lg overflow-hidden"
                      style={{
                        maskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)'
                      }}
                    >
                      <ImageWithFallback 
                        src={image.src} 
                        alt={image.alt}
                        style={{ 
                          width: '100%', 
                          height: '100%', 
                          objectFit: 'cover',
                          objectPosition: 'center'
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Phone Frames Section - Only for GST Invoicing page */}
        {showPhoneFrames && !isInvoiceGeneratorPage && (
          <div className={`w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-6 ${showPhoneFrames ? 'md:hidden' : ''}`}>
            <div className="w-full" style={{ height: '332px' }}>
              <PhoneFrame1 imageSrc={phoneFrameImage} />
            </div>
            <div className="w-full" style={{ height: '332px' }}>
              <PhoneFrame2 imageSrc={phoneFrameImage} />
            </div>
            <div className="w-full" style={{ height: '332px' }}>
              <PhoneFrame3 imageSrc={phoneFrameImage} />
            </div>
            <div className="w-full" style={{ height: '332px' }}>
              <PhoneFrame4 imageSrc={phoneFrameImage} />
            </div>
          </div>
        )}
        
        {/* Invoice Generator Image - Only for Invoice Generator page */}
        {showPhoneFrames && isInvoiceGeneratorPage && (
          <div className="w-full flex justify-center mt-6" style={{ background: 'transparent', position: 'relative', maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)' }}>
            <ImageWithFallback 
              src={invoiceGeneratorImage}
              alt="Invoice Generator"
              className="md:hidden"
              style={{
                width: '950px',
                height: '603px',
                objectFit: 'cover'
              }}
            />
          </div>
        )}
      </ScrollAnimation>
    </section>
  );
}