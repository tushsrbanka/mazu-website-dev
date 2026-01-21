import { ImageWithFallback } from './figma/ImageWithFallback';
import { ScrollAnimation } from './ScrollAnimation';
import { useState, useRef, useEffect } from 'react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    title: 'Owner, Kumar Enterprises',
    image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2MDQ3NjY0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    review: 'This platform has completely transformed how we handle invoicing. The GST calculations are automatic and accurate, saving us hours every week.'
  },
  {
    name: 'Priya Sharma',
    title: 'CEO, Sharma Trading Co.',
    image: 'https://images.unsplash.com/photo-1573497620166-aef748c8c792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGVudHJlcHJlbmV1ciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDUyNTgzOXww&ixlib=rb-4.1.0&q=80&w=1080',
    review: 'The mobile app is a game-changer. I can generate invoices and send payment links to clients on WhatsApp while I\'m on the move.'
  },
  {
    name: 'Amit Patel',
    title: 'Director, Patel Industries',
    image: 'https://images.unsplash.com/photo-1550584013-0a844d3b13e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBidXNpbmVzcyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjA1MjU4NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    review: 'Excellent reporting features! The profit & loss statements and cash flow reports give me complete visibility into my business performance.'
  },
  {
    name: 'Meera Reddy',
    title: 'Founder, Reddy Textiles',
    image: 'https://images.unsplash.com/photo-1675663345944-9440812025c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGJ1c2luZXNzd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA1MjU4NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    review: 'The inventory management feature is brilliant. I always know what\'s in stock and get alerts when items are running low. Highly recommended!'
  },
  {
    name: 'Vikram Singh',
    title: 'Managing Partner, Singh & Co.',
    image: 'https://images.unsplash.com/photo-1758691737605-69a0e78bd193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGVudHJlcHJlbmV1ciUyMGhlYWRzaG90fGVufDF8fHx8MTc2MDUyNTg0MXww&ixlib=rb-4.1.0&q=80&w=1080',
    review: 'Best billing software I\'ve used. The e-way bill generation is seamless, and the customer support team is always ready to help.'
  },
  {
    name: 'Anjali Verma',
    title: 'Proprietor, Verma Electronics',
    image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDUxODc0OHww&ixlib=rb-4.1.0&q=80&w=1080',
    review: 'Free and unlimited invoicing with no hidden costs – it sounded too good to be true, but it really works! This has been perfect for my small business.'
  }
];

export function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const scrollLeft = scrollContainerRef.current.scrollLeft;
        const cardWidth = scrollContainerRef.current.offsetWidth;
        const newActiveSlide = Math.round(scrollLeft / cardWidth);
        setActiveSlide(newActiveSlide);
      }
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const scrollToSlide = (index: number) => {
    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth'
      });
    }
  };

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
            Testimonials
          </div>

          {/* Heading and Subheading Frame */}
          <div className="flex flex-col" style={{ gap: '4px', marginBottom: '48px' }}>
            {/* Heading */}
            <h2 
              className="text-[28px] md:text-[42px] leading-[32px] md:leading-[50.4px]"
              style={{
                fontWeight: 600,
                color: '#1B3B6F'
              }}
            >
              Trusted by thousands of businesses
            </h2>

            {/* Subheading */}
            <p 
              className="text-[16px] md:text-[18px] leading-[24px] md:leading-[28.8px]"
              style={{
                fontWeight: 400,
                color: '#5A6B87'
              }}
            >
              See what our customers have to say about transforming their billing experience.
            </p>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="w-full">
            {/* Desktop Grid */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex flex-col transition-shadow"
                  style={{ 
                    gap: '12px',
                    backgroundColor: '#F4F7FB',
                    borderRadius: '16px',
                    paddingTop: '12px',
                    paddingBottom: '24px',
                    paddingLeft: '12px',
                    paddingRight: '12px',
                    boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 0 0 rgba(0, 0, 0, 0)';
                  }}
                >
                  {/* Image and Info Frame */}
                  <div className="flex items-center" style={{ gap: '8px' }}>
                    {/* Profile Image */}
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="rounded-full object-cover"
                      style={{
                        width: '48px',
                        height: '48px'
                      }}
                    />

                    {/* Info Frame - Name and Job Title */}
                    <div className="flex flex-col text-left" style={{ gap: '0px' }}>
                      {/* Name */}
                      <p 
                        style={{
                          fontSize: '20px',
                          fontWeight: 500,
                          color: '#132E62'
                        }}
                      >
                        {testimonial.name}
                      </p>

                      {/* Job Title */}
                      <p 
                        style={{
                          fontSize: '16px',
                          fontWeight: 500,
                          color: '#8E8E8E'
                        }}
                      >
                        {testimonial.title}
                      </p>
                    </div>
                  </div>

                  {/* Review */}
                  <p 
                    className="text-center"
                    style={{
                      fontSize: '16px',
                      fontWeight: 400,
                      color: '#6F80A1',
                      lineHeight: '1.2'
                    }}
                  >
                    "{testimonial.review}"
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile Horizontal Scroll */}
            <div className="md:hidden">
              <div
                ref={scrollContainerRef}
                className="flex overflow-x-scroll"
                style={{
                  scrollSnapType: 'x mandatory',
                  gap: '12px',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  WebkitOverflowScrolling: 'touch'
                }}
              >
                <style>
                  {`
                    .overflow-x-scroll::-webkit-scrollbar {
                      display: none;
                    }
                  `}
                </style>
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className="flex flex-col flex-shrink-0"
                    style={{ 
                      gap: '12px',
                      backgroundColor: '#F4F7FB',
                      borderRadius: '16px',
                      paddingTop: '12px',
                      paddingBottom: '24px',
                      paddingLeft: '12px',
                      paddingRight: '12px',
                      width: 'calc(100vw - 32px)',
                      scrollSnapAlign: 'start'
                    }}
                  >
                    {/* Image and Info Frame */}
                    <div className="flex items-center" style={{ gap: '8px' }}>
                      {/* Profile Image */}
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="rounded-full object-cover"
                        style={{
                          width: '48px',
                          height: '48px'
                        }}
                      />

                      {/* Info Frame - Name and Job Title */}
                      <div className="flex flex-col text-left" style={{ gap: '0px' }}>
                        {/* Name */}
                        <p 
                          style={{
                            fontSize: '20px',
                            fontWeight: 500,
                            color: '#132E62'
                          }}
                        >
                          {testimonial.name}
                        </p>

                        {/* Job Title */}
                        <p 
                          style={{
                            fontSize: '16px',
                            fontWeight: 500,
                            color: '#8E8E8E'
                          }}
                        >
                          {testimonial.title}
                        </p>
                      </div>
                    </div>

                    {/* Review */}
                    <p 
                      className="text-center"
                      style={{
                        fontSize: '16px',
                        fontWeight: 400,
                        color: '#6F80A1',
                        lineHeight: '1.2'
                      }}
                    >
                      "{testimonial.review}"
                    </p>
                  </div>
                ))}
              </div>

              {/* Pagination Dots */}
              <div 
                className="flex justify-center items-center"
                style={{ 
                  gap: '8px',
                  marginTop: '6px'
                }}
              >
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToSlide(index)}
                    style={{
                      width: activeSlide === index ? '24px' : '8px',
                      height: '8px',
                      borderRadius: '4px',
                      backgroundColor: activeSlide === index ? '#2860CC' : '#D6E2F5',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      padding: 0
                    }}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollAnimation>
    </section>
  );
}