import { ArrowRight } from "lucide-react";
import { InputFields } from "./InputFields";
import { AnimatedText } from "./AnimatedText";
import { Devices } from "./Devices";
import svgPaths from "../imports/svg-25zd5bgug3";

interface LeftFrameProps {
  heading?: string;
  subheading?: string;
  showAnimatedText?: boolean;
  showBadges?: boolean;
  showInputFields?: boolean;
  showDevicesInCTA?: boolean;
  centerAlign?: boolean;
  featureImages?: Array<{ src: string; alt: string }>;
  maxWidth800?: boolean;
  headingMaxWidth800?: boolean;
  subheadingMaxWidth900?: boolean;
  buttonWidth300?: boolean;
}

export function LeftFrame({
  heading = "GST Invoices & E-Way Bills",
  subheading = "Effortless GST billing — create invoices, quotes, and e-way bills in seconds and get paid faster with Mazu.",
  showAnimatedText = true,
  showBadges = true,
  showInputFields = true,
  showDevicesInCTA = false,
  centerAlign = false,
  featureImages = [],
  maxWidth800 = false,
  headingMaxWidth800 = false,
  subheadingMaxWidth900 = false,
  buttonWidth300 = false,
}: LeftFrameProps) {
  return (
    <div className="flex flex-col w-full" style={centerAlign ? { alignItems: 'center' } : {}}>
      {/* Heading and Subheading Frame */}
      <div className="flex flex-col gap-4 mb-6 items-center md:items-start" style={{
        ...(centerAlign && { alignItems: 'center' }),
        ...(maxWidth800 && { maxWidth: '600px' })
      }}>
        <h1
          className="text-[32px] md:text-[60px] text-center md:text-left w-full"
          style={{
            fontWeight: 600,
            lineHeight: "105.8%",
            color: "#1B3B6F",
            ...(centerAlign && { textAlign: 'center' }),
            ...(headingMaxWidth800 && { maxWidth: '800px' }),
          }}
        >
          {showAnimatedText ? (
            <>
              <div><span className="block md:inline pt-[0px] pr-[0px] pb-[8px] pl-[0px]">GST Invoices & E-Way </span>
              <span className="flex items-center justify-center md:inline" style={{ gap: '4px' }}>
                <span className="pt-[0px] pr-[8px] pb-[0px] pl-[0px]">Bills</span>
                {showAnimatedText && (
                  <span 
                    className="inline-flex justify-center items-center md:inline-block md:ml-1"
                    style={{ 
                      width: '60px',
                    }}
                  >
                    <AnimatedText />
                  </span>
                )}
              </span>
              </div>
            </>
          ) : (
            heading
          )}
        </h1>
        <p
          className="text-[16px] md:text-[18px] text-center md:text-left"
          style={{
            fontWeight: 400,
            lineHeight: "1.5",
            color: "#5A6B87",
            ...(centerAlign && { textAlign: 'center' }),
            width: centerAlign ? 'calc(100% - 24px)' : '100%',
            ...(subheadingMaxWidth900 && { maxWidth: '600px' }),
          }}
        >
          {subheading}
        </p>

        {/* Bullet Points Grid */}
        {showBadges && (
          <div className="flex flex-nowrap justify-center md:justify-start" style={{ gap: '8px', maxWidth: 'fill-content' }}>
            {[
              'Free Forever',
              'No Credit Card Required'
            ].map((text, index) => (
              <div 
                key={index}
                style={{
                  backgroundColor: '#F2F6FC',
                  borderRadius: '8px',
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  minWidth: '150px'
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
                      stroke="#2860CC" 
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p style={{ 
                  fontSize: '16px', 
                  color: '#2860CC',
                  whiteSpace: 'nowrap',
                  letterSpacing: '-0.32px',
                  lineHeight: '1.3'
                }}>
                  {text}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Form */}
      <div className="space-y-6" style={centerAlign ? { alignItems: 'center', display: 'flex', flexDirection: 'column' } : {}}>
        {/* Input Fields Frame */}
        {showInputFields && <InputFields />}

        {/* Buttons Frame - Combined CTA and Download */}
        {showDevicesInCTA ? (
          <div className="flex flex-col gap-2 md:gap-6 w-full">
            <div className={`relative block w-full ${buttonWidth300 ? 'md:w-[300px]' : 'md:w-[400px]'}`}>
              <button
                className="gap-4 flex items-center justify-center w-full text-[18px] md:text-[16px] font-medium"
                style={{
                  backgroundColor: "#2860CC",
                  paddingLeft: "16px",
                  paddingRight: "16px",
                  paddingTop: "12px",
                  paddingBottom: "12px",
                  borderRadius: "8px",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  height: "fit-content",
                }}
              >
                Generate Invoice
                <ArrowRight className="h-[18px] w-[18px] md:h-4 md:w-4" />
              </button>
            </div>
            <Devices centerAlign={centerAlign} />
          </div>
        ) : (
          <div className="relative block w-full">
            <button
              className="gap-4 flex items-center justify-center w-full md:w-fit text-[18px] md:text-[16px] font-medium"
              style={{
                backgroundColor: "#2860CC",
                paddingLeft: "16px",
                paddingRight: "16px",
                paddingTop: "12px",
                paddingBottom: "12px",
                borderRadius: "8px",
                color: "white",
                border: "none",
                cursor: "pointer",
                height: "fit-content",
              }}
            >
              Generate Invoice
              <ArrowRight className="h-[18px] w-[18px] md:h-4 md:w-4" />
            </button>
          </div>
        )}
        
      </div>
    </div>
  );
}