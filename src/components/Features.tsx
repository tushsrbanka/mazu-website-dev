import Items from '../imports/Items';
import { ScrollAnimation } from './ScrollAnimation';

export function Features() {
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
          Features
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
            All your billing needs, covered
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

        {/* Feature Cards */}
        <div className="w-full">
          <Items />
        </div>
      </div>
      </ScrollAnimation>
    </section>
  );
}