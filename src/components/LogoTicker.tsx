const businessTypes = [
  'Startups',
  'Small Businesses',
  'Enterprises',
  'Retailers',
  'Manufacturers',
  'Wholesalers',
  'Service Providers',
  'Freelancers'
];

// Duplicate the array for seamless loop
const duplicatedTypes = [...businessTypes, ...businessTypes];

export function LogoTicker() {
  return (
    <div className="w-full flex justify-center overflow-hidden pt-[48px] md:pt-[96px] pr-[0px] pb-[0px] pl-[0px] px-[0px]">
      <div style={{ maxWidth: '900px', width: '100%' }}>
        <div className="flex flex-col items-center gap-4">
          {/* "TRUSTED BY" text */}
          <div 
            style={{
              fontSize: '16px',
              fontWeight: 600,
              color: '#6F80A1',
              letterSpacing: '2px'
            }}
          >
            TRUSTED BY
          </div>
          
          <div className="relative overflow-hidden w-full m-[0px] px-[0px] py-[4px] py-[12px]">
            {/* Gradient overlays for fade effect */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
              style={{
                background: 'linear-gradient(to right, rgba(251, 252, 254, 1), rgba(251, 252, 254, 0.8), rgba(251, 252, 254, 0.5), rgba(251, 252, 254, 0.2), transparent)'
              }}
            />
            <div 
              className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
              style={{
                background: 'linear-gradient(to left, rgba(251, 252, 254, 1), rgba(251, 252, 254, 0.8), rgba(251, 252, 254, 0.5), rgba(251, 252, 254, 0.2), transparent)'
              }}
            />
            
            {/* Scrolling text container */}
            <div className="flex gap-12 animate-scroll">
              {duplicatedTypes.map((type, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-center flex-shrink-0"
                  style={{
                    fontSize: '16px',
                    fontWeight: 400,
                    color: '#576685',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {type}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 29.5s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
