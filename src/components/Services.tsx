import { FileText, Package, ShoppingCart, BarChart3, Users, ArrowRight } from 'lucide-react';
import { ScrollAnimation } from './ScrollAnimation';
import { useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import imgImage4 from "figma:asset/d13f9109e19a150573ffe3444752d881925aa8b5.png";
import imgGeminiGeneratedImage5Yudu5Yudu5Yudu51 from "figma:asset/bb1ba0093da36468616161a08b7b679b4c80646e.png";
import imgGeminiGeneratedImage5Yudu5Yudu5Yudu53 from "figma:asset/839317e70044ef9a58ef644d8aa4abe448c00a9d.png";
import imgGeminiGeneratedImage7Xzi617Xzi617Xzi1 from "figma:asset/850c9551b77fe3e9b80a2df343c4f33543c7fb2f.png";
import imgGeminiGeneratedImageV81Hy3V81Hy3V81H1 from "figma:asset/29038d679810c89bc4f01b582c3593223b8163bd.png";

const capabilities = [
  {
    icon: FileText,
    image: imgImage4,
    title: 'GST Invoicing & E-Way Bills',
    description: 'Create GST-compliant invoices and e-way bills with automated tax calculations and customizable templates.'
  },
  {
    icon: Package,
    image: imgGeminiGeneratedImage5Yudu5Yudu5Yudu51,
    title: 'Inventory Management',
    description: 'Track stock levels, manage products, and get low-stock alerts to keep your business running smoothly.'
  },
  {
    icon: ShoppingCart,
    image: imgGeminiGeneratedImage5Yudu5Yudu5Yudu53,
    title: 'Purchase Management',
    description: 'Streamline your procurement process with purchase orders, vendor management, and expense tracking.'
  },
  {
    icon: BarChart3,
    image: imgGeminiGeneratedImage7Xzi617Xzi617Xzi1,
    title: 'Reports & Analytics',
    description: 'Get detailed insights with comprehensive reports on sales, purchases, profit & loss, and cash flow.'
  },
  {
    icon: Users,
    image: imgGeminiGeneratedImageV81Hy3V81Hy3V81H1,
    title: 'Customer & Vendor Management',
    description: 'Maintain organized records of customers and vendors with complete transaction history and balance tracking.'
  }
];

export function Services() {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = container.offsetWidth - 32; // Account for padding
      const newActiveCard = Math.round(scrollLeft / cardWidth);
      setActiveCard(newActiveCard);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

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
          Services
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
            Everything You Need to Bill Better.
          </h2>

          {/* Subheading */}
          <p 
            className="text-[16px] md:text-[18px] leading-[24px] md:leading-[28.8px]"
            style={{
              fontWeight: 400,
              color: '#5A6B87'
            }}
          >
            From invoices to e-way bills, manage everything effortlessly in one platform.
          </p>
        </div>

        {/* Mobile: Horizontal Scrollable Cards */}
        <div className="w-full md:hidden pt-[0px] pr-[0px] pb-[8px] pl-[0px]">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-[4px] snap-x snap-mandatory scrollbar-hide pb-[4px]"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              const isActive = index === activeCard;
              return (
                <div
                  key={index}
                  className="flex-shrink-0 snap-center transition-transform duration-300"
                  style={{ 
                    width: '310.684px', 
                    marginLeft: index === 0 ? '16px' : '0', 
                    marginRight: index === capabilities.length - 1 ? '16px' : '0',
                    transform: isActive ? 'scale(1)' : 'scale(0.9)',
                    opacity: isActive ? 1 : 0.7
                  }}
                >
                  <div
                    className="bg-white content-stretch flex flex-col items-center transition-shadow duration-300"
                    style={{ 
                      paddingTop: '12.465px',
                      paddingBottom: '16.12px',
                      paddingLeft: '1.5px',
                      paddingRight: '1.5px',
                      borderRadius: '14.62px',
                      height: '100%',
                      border: '1.5px solid #DAE7F6',
                      gap: '10.964px',
                      boxShadow: isActive ? '0px 2px 8px rgba(40, 96, 204, 0.08)' : 'none'
                    }}
                  >
                    {/* Icon Container */}
                    <div 
                      className="bg-[#f2f6fc] flex items-center justify-center rounded-full"
                      style={{
                        width: '51.167px',
                        height: '51.167px'
                      }}
                    >
                      <Icon size={25.584} strokeWidth={2.13196} color="#2860CC" />
                    </div>

                    {/* Heading & Subheading */}
                    <div className="relative shrink-0 w-full">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full" style={{ gap: '3.655px', paddingLeft: '7.31px', paddingRight: '7.31px' }}>
                        {/* Heading */}
                        <div className="relative shrink-0 w-full">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
                            <p className="basis-0 font-['Outfit',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-center" style={{ fontSize: '18.276px' }}>
                              {capability.title}
                            </p>
                          </div>
                        </div>
                        
                        {/* Subheading */}
                        <div className="relative shrink-0 w-full">
                          <div className="flex flex-row items-center justify-center size-full">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
                              <p className="basis-0 font-['Outfit',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-center" style={{ fontSize: '13.707px' }}>
                                {capability.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Button */}
                    <div className="relative shrink-0 w-full">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative w-full">
                        <button
                          className="content-stretch flex items-center relative shrink-0 cursor-pointer transition-opacity hover:opacity-80"
                          style={{
                            gap: '7.31px',
                            paddingLeft: '14.62px',
                            paddingRight: '14.62px',
                            paddingTop: '7.31px',
                            paddingBottom: '7.31px',
                            borderRadius: '7.31px',
                            border: '0.597px solid #2860CC',
                            backgroundColor: 'transparent'
                          }}
                          onClick={() => {
                            window.scrollTo(0, 0);
                            navigate('/gst-invoicing');
                          }}
                        >
                          <p className="font-['Outfit',sans-serif] font-medium leading-[21.931px] relative shrink-0 text-[#2860cc] text-center text-nowrap" style={{ fontSize: '14.62px' }}>
                            Learn More
                          </p>
                          <div className="relative shrink-0" style={{ width: '14.619px', height: '14.619px' }}>
                            <ArrowRight size={14.619} strokeWidth={1.21827} color="#2860CC" />
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2">
            {capabilities.map((_, index) => (
              <div
                key={index}
                style={{
                  width: index === activeCard ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: index === activeCard ? '#2860CC' : '#D6E2F5',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Grid Layout */}
        <div className="w-full hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {capabilities.map((capability, index) => {
            const [isHovered, setIsHovered] = useState(false);
            
            return (
              <div
                key={index}
                className={`group flex flex-col gap-[16px] items-center bg-white transition-all col-span-1 ${index < 3 ? 'md:col-span-2 lg:col-span-2' : 'md:col-span-1 lg:col-span-3'}`}
                style={{ 
                  paddingTop: '1px',
                  paddingBottom: '17px',
                  paddingLeft: '1px',
                  paddingRight: '1px',
                  borderRadius: '16px',
                  height: '100%',
                  border: '1px solid #EEF4FB',
                  // boxShadow: '0px 0px 2px 0px rgba(0,0,0,0.24)'
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* Image Container with Gradient Hover */}
                <div 
                  className="w-full relative rounded-bl-[66.314px] rounded-br-[66px] rounded-tl-[16px] rounded-tr-[16px] transition-all duration-300"
                  style={{
                    background: isHovered 
                      ? 'linear-gradient(180deg, #D3E4F8 0%, #E2CCFF 100%)'
                      : 'transparent',
                    padding: '12px 0'
                  }}
                >
                  <div className="flex items-center justify-center">
                    <div 
                      className="relative shadow-[0px_2.21px_6.631px_0px_rgba(0,0,0,0.12)]"
                      style={{
                        width: '152.523px',
                        height: '198.279px'
                      }}
                    >
                      <img 
                        alt={capability.title}
                        src={capability.image}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Content Container */}
                <div className="flex flex-col gap-[12px] items-start w-full">
                  {/* Heading & Subheading */}
                  <div className="flex flex-col gap-[4px] items-start px-[12px] pb-[12px] w-full">
                    <div className="flex items-center justify-center w-full">
                      <h3 
                        className="font-['Outfit',sans-serif] text-center"
                        style={{
                          fontSize: '20px',
                          fontWeight: 600,
                          color: '#1B3B6F',
                          lineHeight: 'normal'
                        }}
                      >
                        {capability.title}
                      </h3>
                    </div>
                    
                    <div className="flex items-center justify-center w-full">
                      <p 
                        className="font-['Outfit',sans-serif] text-center"
                        style={{
                          fontSize: '16px',
                          fontWeight: 400,
                          color: '#5A6B87',
                          lineHeight: 'normal'
                        }}
                      >
                        {capability.description}
                      </p>
                    </div>
                  </div>

                  {/* Button */}
                  <div className="flex flex-col items-center justify-center px-0 py-[4.421px] w-full">
                    <button
                      className="flex items-center justify-center gap-[8.447px] px-[16.894px] py-[8.447px] rounded-[8.447px] bg-[#2860cc] cursor-pointer transition-opacity hover:opacity-90"
                      style={{
                        border: '0.689px solid #2860CC'
                      }}
                      onClick={() => {
                        window.scrollTo(0, 0);
                        navigate('/gst-invoicing');
                      }}
                    >
                      <p 
                        className="font-['Outfit',sans-serif] text-white text-center whitespace-nowrap"
                        style={{
                          fontSize: '16.894px',
                          fontWeight: 500,
                          lineHeight: '25.341px'
                        }}
                      >
                        Learn More
                      </p>
                      <ArrowRight size={16.893} strokeWidth={1.40772} color="white" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </ScrollAnimation>
    </section>
  );
}