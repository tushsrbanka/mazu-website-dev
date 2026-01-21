import { ScrollAnimation } from './ScrollAnimation';
import logoImage from 'figma:asset/20e7e2d4e8a6d6db55c527cca708b5d1dfbc855b.png';
import invoiceImage from 'figma:asset/42eed1daff4d77bbfba18fcfbd4b8912d301a497.png';
import invoiceGeneratorImage from 'figma:asset/267bf547d3ae38bf3a9d788f3ce926e55e8845a6.png';
import expenseTrackerImage from 'figma:asset/617ba598aa9db30fee1af64bc05c0c19e5e72813.png';
import profitLossImage from 'figma:asset/af143e317f7517e11a3d441e8eb527b8b9f6ac1a.png';
import taxCalculatorImage from 'figma:asset/caf6c1d65d84763b6a695eccbd75f260935fe112.png';
import financialReportImage from 'figma:asset/3d81fa84481a1c28eaf48d78f978e12fb7a42020.png';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function FreeTools() {
  return (
    <section className="container mx-auto px-3 py-24">
      <ScrollAnimation>
        <div className="flex flex-col items-center text-center max-w-7xl mx-auto">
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
            Free Tools
          </div>

          {/* Text Frame */}
          <div className="flex flex-col" style={{ gap: '4px', marginBottom: '4px' }}>
            {/* Heading */}
            <h2 
              className="text-[28px] md:text-[42px] leading-[32px] md:leading-[50.4px]"
              style={{
                fontWeight: 600,
                color: '#1B3B6F'
              }}
            >
              Boost Your Business with Free Tools.
            </h2>

            {/* Subheading */}
            <p 
              className="text-[16px] md:text-[18px] leading-[24px] md:leading-[28.8px]"
              style={{
                fontWeight: 400,
                color: '#5A6B87'
              }}
            >
              Explore easy-to-use resources built to help you work smarter and faster.
            </p>
          </div>

          {/* Tools Container */}
          <div className="w-full flex flex-col" style={{ gap: '24px' }}>
            {/* Invoice Generator Frame */}
            <div 
              className="w-full flex items-center gap-12 bg-white"
              style={{
                padding: '48px',
                borderRadius: '16px'
              }}
            >
              {/* Left Side - Text Content */}
              <div className="flex-1 text-left">
                <h4 
                  style={{
                    fontSize: '32px',
                    fontWeight: 500,
                    color: '#1B3B6F',
                    marginBottom: '8px'
                  }}
                >
                  Invoice Generator
                </h4>
                <p 
                  style={{
                    fontSize: '16px',
                    fontWeight: 400,
                    color: '#5A6B87',
                    lineHeight: '1.6'
                  }}
                >
                  Create GST-compliant invoices in seconds with your logo, items, and taxes.
                  Fast, accurate, and perfect for freelancers and small businesses.
                </p>
              </div>

              {/* Right Side - Invoice Mockup */}
              <div 
                className="flex-1"
                style={{
                  backgroundColor: '#F7F9FD',
                  borderRadius: '12px',
                  padding: '32px',
                  border: '1px solid #E5EAF4'
                }}
              >
                {/* Invoice Mockup */}
                <img 
                  src={invoiceGeneratorImage} 
                  alt="Invoice Preview" 
                  style={{ 
                    width: '200px',
                    height: 'auto',
                    display: 'block',
                    margin: '0 auto',
                    borderRadius: '8px'
                  }}
                />
              </div>
            </div>

            {/* Expense Tracker Frame */}
            <div 
              className="w-full flex items-center gap-12 bg-white"
              style={{
                padding: '48px',
                borderRadius: '16px',
                flexDirection: 'row-reverse'
              }}
            >
              {/* Left Side - Text Content */}
              <div className="flex-1 text-left">
                <h4 
                  style={{
                    fontSize: '32px',
                    fontWeight: 500,
                    color: '#1B3B6F',
                    marginBottom: '8px'
                  }}
                >
                  Expense Tracker
                </h4>
                <p 
                  style={{
                    fontSize: '16px',
                    fontWeight: 400,
                    color: '#5A6B87',
                    lineHeight: '1.6'
                  }}
                >
                  Track and categorize your business expenses effortlessly. Monitor spending patterns, upload receipts, and generate detailed expense reports for better financial control.
                </p>
              </div>

              {/* Right Side - Mockup */}
              <div 
                className="flex-1"
                style={{
                  backgroundColor: '#F7F9FD',
                  borderRadius: '12px',
                  padding: '32px',
                  border: '1px solid #E5EAF4'
                }}
              >
                <img 
                  src={expenseTrackerImage} 
                  alt="Expense Tracker Preview" 
                  style={{ 
                    width: '200px',
                    height: 'auto',
                    display: 'block',
                    margin: '0 auto',
                    borderRadius: '8px'
                  }}
                />
              </div>
            </div>

            {/* Profit & Loss Calculator Frame */}
            <div 
              className="w-full flex items-center gap-12 bg-white"
              style={{
                padding: '48px',
                borderRadius: '16px'
              }}
            >
              {/* Left Side - Text Content */}
              <div className="flex-1 text-left">
                <h4 
                  style={{
                    fontSize: '32px',
                    fontWeight: 500,
                    color: '#1B3B6F',
                    marginBottom: '8px'
                  }}
                >
                  Profit & Loss Calculator
                </h4>
                <p 
                  style={{
                    fontSize: '16px',
                    fontWeight: 400,
                    color: '#5A6B87',
                    lineHeight: '1.6'
                  }}
                >
                  Calculate your business profitability with ease. Input revenue and expenses to instantly see your profit margins, net income, and financial health metrics.
                </p>
              </div>

              {/* Right Side - Mockup */}
              <div 
                className="flex-1"
                style={{
                  backgroundColor: '#F7F9FD',
                  borderRadius: '12px',
                  padding: '32px',
                  border: '1px solid #E5EAF4'
                }}
              >
                <img 
                  src={profitLossImage} 
                  alt="Profit & Loss Calculator Preview" 
                  style={{ 
                    width: '200px',
                    height: 'auto',
                    display: 'block',
                    margin: '0 auto',
                    borderRadius: '8px'
                  }}
                />
              </div>
            </div>

            {/* Tax Calculator Frame */}
            <div 
              className="w-full flex items-center gap-12 bg-white"
              style={{
                padding: '48px',
                borderRadius: '16px',
                flexDirection: 'row-reverse'
              }}
            >
              {/* Left Side - Text Content */}
              <div className="flex-1 text-left">
                <h4 
                  style={{
                    fontSize: '32px',
                    fontWeight: 500,
                    color: '#1B3B6F',
                    marginBottom: '8px'
                  }}
                >
                  Tax Calculator
                </h4>
                <p 
                  style={{
                    fontSize: '16px',
                    fontWeight: 400,
                    color: '#5A6B87',
                    lineHeight: '1.6'
                  }}
                >
                  Estimate your tax obligations accurately with our comprehensive tax calculator. Support for GST, income tax, and various business tax calculations to plan ahead.
                </p>
              </div>

              {/* Right Side - Mockup */}
              <div 
                className="flex-1"
                style={{
                  backgroundColor: '#F7F9FD',
                  borderRadius: '12px',
                  padding: '32px',
                  border: '1px solid #E5EAF4'
                }}
              >
                <img 
                  src={taxCalculatorImage} 
                  alt="Tax Calculator Preview" 
                  style={{ 
                    width: '200px',
                    height: 'auto',
                    display: 'block',
                    margin: '0 auto',
                    borderRadius: '8px'
                  }}
                />
              </div>
            </div>

            {/* Financial Report Generator Frame */}
            <div 
              className="w-full flex items-center gap-12 bg-white"
              style={{
                padding: '48px',
                borderRadius: '16px'
              }}
            >
              {/* Left Side - Text Content */}
              <div className="flex-1 text-left">
                <h4 
                  style={{
                    fontSize: '32px',
                    fontWeight: 500,
                    color: '#1B3B6F',
                    marginBottom: '8px'
                  }}
                >
                  Financial Report Generator
                </h4>
                <p 
                  style={{
                    fontSize: '16px',
                    fontWeight: 400,
                    color: '#5A6B87',
                    lineHeight: '1.6'
                  }}
                >
                  Generate professional financial reports in minutes. Create balance sheets, cash flow statements, and comprehensive financial summaries for stakeholders.
                </p>
              </div>

              {/* Right Side - Mockup */}
              <div 
                className="flex-1"
                style={{
                  backgroundColor: '#F7F9FD',
                  borderRadius: '12px',
                  padding: '32px',
                  border: '1px solid #E5EAF4'
                }}
              >
                <img 
                  src={financialReportImage} 
                  alt="Financial Report Generator Preview" 
                  style={{ 
                    width: '200px',
                    height: 'auto',
                    display: 'block',
                    margin: '0 auto',
                    borderRadius: '8px'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </ScrollAnimation>
    </section>
  );
}