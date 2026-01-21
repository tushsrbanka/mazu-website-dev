import { useState, useEffect } from 'react';
import googlePlayIcon from 'figma:asset/73cda017108343ec119d8ba5c6f4195e9b98f027.png';
import appleIcon from 'figma:asset/b5589ac62e1944409e10d4ecfb036c20bee4731b.png';

interface DevicesProps {
  isFooter?: boolean;
  centerAlign?: boolean;
}

export function Devices({ isFooter = false, centerAlign = false }: DevicesProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    // Check if it's mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Check device type
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
    setIsIOS(/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream);
    setIsAndroid(/android/i.test(userAgent));
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // On mobile, show only the appropriate store button
  if (isMobile) {
    if (isIOS) {
      return (
        <a
          href="#"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            padding: '12px 16px',
            backgroundColor: '#FFFFFF',
            color: '#242424',
            border: '1px solid #D1D1D1',
            borderRadius: '8px',
            textDecoration: 'none',
            transition: 'opacity 0.2s',
            width: '100%'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.8';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
        >
          <img 
            src={appleIcon} 
            alt="Apple" 
            style={{ 
              width: '20px', 
              height: '20px',
              flexShrink: 0
            }} 
          />
          <span style={{ fontSize: '16px', fontWeight: 500 }}>Download on the App Store</span>
        </a>
      );
    } else if (isAndroid) {
      return (
        <a
          href="#"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            padding: '12px 16px',
            backgroundColor: '#FFFFFF',
            color: '#242424',
            border: '1px solid #D1D1D1',
            borderRadius: '8px',
            textDecoration: 'none',
            transition: 'opacity 0.2s',
            width: '100%'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.8';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
        >
          <img 
            src={googlePlayIcon} 
            alt="Google Play" 
            style={{ 
              width: '20px', 
              height: '20px',
              flexShrink: 0
            }} 
          />
          <span style={{ fontSize: '16px', fontWeight: 500 }}>Get it on Google Play</span>
        </a>
      );
    }
  }

  // Desktop view - show both buttons
  return (
    <div 
      className={centerAlign ? "justify-center md:justify-center" : "justify-start md:justify-start"}
      style={{ 
        display: 'flex',
        flexDirection: 'row',
        gap: '8px',
        width: centerAlign ? '100%' : (isMobile ? '100%' : 'auto')
      }}
    >
      <a
        href="#"
        style={{
          display: isMobile ? 'none' : 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '8px 8px',
          backgroundColor: '#000000',
          color: '#FFFFFF',
          borderRadius: '8px',
          textDecoration: 'none',
          transition: 'opacity 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '0.8';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '1';
        }}
      >
        <img 
          src={googlePlayIcon} 
          alt="Google Play" 
          style={{ 
            width: '16px', 
            height: '16px',
            flexShrink: 0,
            filter: 'brightness(0) invert(1)'
          }} 
        />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <span style={{ fontSize: '10px', fontWeight: 400, lineHeight: '1', color: '#DBDBDB' }}>GET IT ON</span>
          <span style={{ fontSize: '14px', fontWeight: 500, lineHeight: '1.2' }}>Google Play</span>
        </div>
      </a>
      <a
        href="#"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: (isMobile && !isFooter) ? '12px 16px' : '8px 8px',
          backgroundColor: (isMobile && !isFooter) ? '#FFFFFF' : '#000000',
          color: (isMobile && !isFooter) ? '#242424' : '#FFFFFF',
          border: (isMobile && !isFooter) ? '1px solid #D1D1D1' : 'none',
          borderRadius: '8px',
          textDecoration: 'none',
          transition: 'opacity 0.2s',
          width: (isMobile && !isFooter) ? '100%' : 'auto',
          justifyContent: (isMobile && !isFooter) ? 'center' : 'flex-start'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '0.8';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '1';
        }}
      >
        <img 
          src={(isMobile && isAndroid) ? googlePlayIcon : appleIcon} 
          alt={(isMobile && isAndroid) ? "Google Play" : "Apple"} 
          style={{ 
            width: (isMobile && !isFooter) ? '20px' : '16px', 
            height: (isMobile && !isFooter) ? '20px' : '16px',
            flexShrink: 0,
            filter: (isMobile && !isFooter) ? 'none' : 'brightness(0) invert(1)'
          }} 
        />
        {(isMobile && !isFooter) ? (
          <span style={{ fontSize: '16px', fontWeight: 500 }}>
            {isAndroid ? 'Get it on Google Play' : 'Download on the App Store'}
          </span>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '10px', fontWeight: 400, lineHeight: '1', color: '#DBDBDB' }}>
              {(isMobile && isFooter && isAndroid) ? 'GET IT ON' : 'Download on the'}
            </span>
            <span style={{ fontSize: '14px', fontWeight: 500, lineHeight: '1.2' }}>
              {(isMobile && isFooter && isAndroid) ? 'Google Play' : 'App Store'}
            </span>
          </div>
        )}
      </a>
    </div>
  );
}
