import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight, FileText, Truck, Package, Users, User, Gem, Hotel, Store, Armchair, Pencil, Car } from 'lucide-react';
import { Button } from './ui/button';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import logoImage from 'figma:asset/f21bcccbb5d2e47d5ff4654a929090c24e09eb10.png';
import devicesImage from 'figma:asset/76faf8f617b56e6f079c5a7ead8f927f5a5fee32.png';
import googlePlayIcon from 'figma:asset/a8ec51b35a4de9c09de07f0fbe6c870c866efafd.png';
import appleIcon from 'figma:asset/dd72568b53c2ff9177fd2a6f2e62e00ce1b3c8aa.png';
import { ImageWithFallback } from './figma/ImageWithFallback';
import svgPaths from './imports/svg-mhe1nx1fzv';
import svgPathsFeatures from './imports/svg-19a4xd9xpq';
import svgPathsIndustries from './imports/svg-9uco6891j3';
import svgPathsCategory from './imports/svg-vljqwsj1q9';
import svgPathsChevron from './imports/svg-ziydbgl2fq';
import svgPathsChevronNew from './imports/svg-tufeapcccj';
import ChevronIcon from '../imports/Icon-2176-243';
import Ai from '../imports/Ai-2187-10972';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isIndustriesDropdownOpen, setIsIndustriesDropdownOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState('Home');
  const [lastCommittedMenuItem, setLastCommittedMenuItem] = useState('Home');
  const [isNearBottom, setIsNearBottom] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileFeaturesOpen, setIsMobileFeaturesOpen] = useState(true);
  const [isMobileIndustriesOpen, setIsMobileIndustriesOpen] = useState(true);
  const [isMobileCategoryOpen, setIsMobileCategoryOpen] = useState(false);
  const [isMobileFreeToolsOpen, setIsMobileFreeToolsOpen] = useState(false);
  const [isMobileIndustriesListOpen, setIsMobileIndustriesListOpen] = useState(false);
  const [activeMenuItem, setActiveMenuItem] = useState<string | null>(null);
  const [selectedDropdownItem, setSelectedDropdownItem] = useState<string | null>(null);
  const menuItems = ['Home', 'Features', 'Industries'];

  // Update selected menu item based on current route
  useEffect(() => {
    const path = location.pathname;
    if (path === '/') {
      setSelectedMenuItem('Home');
      setLastCommittedMenuItem('Home');
      setSelectedDropdownItem(null);
    } else if (path === '/industries') {
      setSelectedMenuItem('Industries');
      setLastCommittedMenuItem('Industries');
      setSelectedDropdownItem(null);
    } else if (path === '/features' || path === '/gst-invoicing') {
      setSelectedMenuItem('Features');
      setLastCommittedMenuItem('Features');
      if (path === '/gst-invoicing') {
        setSelectedDropdownItem('GST Invoicing & E-Way Bills');
      }
    } else if (path === '/invoice-generator') {
      setSelectedMenuItem('Features');
      setLastCommittedMenuItem('Features');
      setSelectedDropdownItem('Invoice Generator');
    } else if (path === '/free-tools') {
      setSelectedMenuItem('Home');
      setLastCommittedMenuItem('Home');
      setSelectedDropdownItem(null);
    } else if (path === '/freelance') {
      setSelectedMenuItem('Industries');
      setLastCommittedMenuItem('Industries');
      setSelectedDropdownItem('Freelancers');
    }
    // Close mobile menu when route changes
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Detect when user scrolls near the bottom of the page
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      // Consider "near bottom" as within 800px of the bottom
      const distanceFromBottom = documentHeight - (scrollTop + windowHeight);
      setIsNearBottom(distanceFromBottom < 800);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const industriesList = [
    { name: 'Freelancers', icon: User, description: 'Smart billing for independent pros' },
    { name: 'Jewellers', icon: Gem, description: 'Manage HSN codes & metal rates' },
    { name: 'Hotel & Restaurants', icon: Hotel, description: 'KOT & table management' },
    { name: 'Retail', icon: Store, description: 'Fast billing & inventory tracking' },
    { name: 'Furniture', icon: Armchair, description: 'Manage orders & delivery challans' },
    { name: 'Stationary', icon: Pencil, description: 'Bulk item billing made easy' },
    { name: 'Automobile', icon: Car, description: 'Service estimation & job cards' },
  ];

  const industryItems = [
    { name: 'Invoice Generator', icon: FileText, description: 'Create professional invoices instantly', showFreeTag: true },
    { name: 'E-Invoice Generator', icon: FileText, description: 'Generate GST-compliant e-invoices', showFreeTag: true },
    { name: 'E-Way Bill Generator', icon: Truck, description: 'Create e-way bills seamlessly', showFreeTag: true },
    { name: 'Quotation Generator', icon: FileText, description: 'Build accurate quotations quickly', showFreeTag: true },
    { name: 'Pro Forma Invoice Generator', icon: FileText, description: 'Generate pro forma invoices easily', showFreeTag: true },
  ];

  const categoryItems = [
    { name: 'GST Invoicing & E-Way Bills', icon: FileText, description: 'Compliant GST billing made easy', showFreeTag: true },
    { name: 'Inventory & Billing Management ', icon: Truck, description: 'Generate e-way bills instantly', showFreeTag: false },
    { name: 'Customer Management', icon: Package, description: 'Track stock in real-time', showFreeTag: true },
    { name: 'Purchase management', icon: Users, description: 'Organize customer relationships', showFreeTag: false },
    { name: 'Reports & Analytics', icon: Users, description: 'Organize customer relationships', showFreeTag: false },
  ];

  return (
    <>
      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-transparent z-[150]"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div 
        className="md:hidden fixed top-0 left-0 h-full z-[200]"
        style={{
          width: '320px',
          maxWidth: '85vw',
          backgroundColor: '#FFFFFF',
          boxShadow: '4px 0 12px rgba(0, 0, 0, 0.1)',
          transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Logo and Close Button */}
        <div style={{ 
          padding: '16px', 
          borderBottom: '1px solid #E8EDF5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <img 
            src={logoImage} 
            alt="Mazu Logo" 
            style={{ height: '40px', width: 'auto', objectFit: 'contain' }}
          />
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ 
              color: '#2860CC',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={24} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
          <nav style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {/* Home */}
              <li>
                <button
                  onClick={() => {
                    window.scrollTo(0, 0);
                    setSelectedMenuItem('Home');
                    setLastCommittedMenuItem('Home');
                    navigate('/');
                    setIsMobileMenuOpen(false);
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '12px',
                    backgroundColor: selectedMenuItem === 'Home' ? '#F2F6FC' : 'transparent',
                    color: selectedMenuItem === 'Home' ? '#2860CC' : '#757D8E',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '15px',
                    fontWeight: selectedMenuItem === 'Home' ? 500 : 400,
                    transition: 'all 0.2s'
                  }}
                >
                  Home
                </button>
              </li>
              
              {/* Features with Dropdown */}
              <li>
                <div
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    paddingLeft: '8px',
                    paddingRight: '12px',
                    paddingTop: '8px',
                    paddingBottom: '4px',
                    backgroundColor: 'transparent',
                    color: '#757D8E',
                    borderRadius: '8px',
                    fontSize: '15px',
                    fontWeight: 400,
                    fontFamily: 'Outfit, sans-serif',
                    lineHeight: '22.5px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    pointerEvents: 'none'
                  }}
                >
                  Features
                </div>
                
                {/* Features Dropdown Content - Always Visible */}
                <div style={{ marginTop: '0px', paddingLeft: '8px', paddingRight: '8px', paddingBottom: '8px' }}>
                  {/* Category Section */}
                  <div style={{ backgroundColor: '#F7F9FD', borderRadius: '8px', paddingLeft: '8px', paddingRight: '8px', paddingTop: '12px', paddingBottom: '12px', marginBottom: '8px' }}>
                      <div 
                        onClick={() => setIsMobileCategoryOpen(!isMobileCategoryOpen)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          paddingLeft: '8px',
                          paddingRight: '4px',
                          paddingTop: '0px',
                          paddingBottom: '0px',
                          cursor: 'pointer'
                        }}
                      >
                        <h3 style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#132E62',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          lineHeight: '16px',
                          fontFamily: 'Outfit, sans-serif',
                          flex: 1,
                          margin: 0
                        }}>
                          CATEGORY
                        </h3>
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          flexShrink: 0,
                          width: '16px',
                          height: '16px',
                          transform: isMobileCategoryOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease'
                        }}>
                          <ChevronIcon />
                        </div>
                      </div>
                      {isMobileCategoryOpen && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>
                        {categoryItems.map((item) => {
                          const Icon = item.icon;
                          const isSelected = selectedDropdownItem === item.name;
                          const isActive = activeMenuItem === item.name;
                          return (
                            <a
                              key={item.name}
                              href="#"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '7.999px',
                                paddingLeft: '7.999px',
                                paddingRight: '7.999px',
                                paddingTop: '8px',
                                paddingBottom: '8px',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                transition: 'background-color 0.2s',
                                backgroundColor: isSelected ? '#EDF2FD' : (isActive ? '#E2EAFB' : 'transparent')
                              }}
                              onMouseDown={() => setActiveMenuItem(item.name)}
                              onMouseUp={() => setActiveMenuItem(null)}
                              onMouseLeave={() => setActiveMenuItem(null)}
                              onTouchStart={() => setActiveMenuItem(item.name)}
                              onTouchEnd={() => setActiveMenuItem(null)}
                              onClick={(e) => {
                                e.preventDefault();
                                if (item.name === 'GST-Invoicing' || item.name === 'GST Invoicing & E-Way Bills') {
                                  setSelectedDropdownItem(item.name);
                                  window.scrollTo(0, 0);
                                  navigate('/gst-invoicing');
                                }
                                setIsMobileMenuOpen(false);
                                setIsMobileFeaturesOpen(false);
                              }}
                            >
                              <div style={{
                                width: '27.304px',
                                height: '27.304px',
                                borderRadius: '6px',
                                border: '0.653px solid #D8E6F8',
                                backgroundColor: '#FFFFFF',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                padding: '0.653px'
                              }}>
                                <Icon size={13.999} style={{ color: '#2860CC', strokeWidth: 1.16657 }} />
                              </div>
                              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                <div style={{ fontSize: '15px', color: '#132E62', fontWeight: 400, lineHeight: '19.5px', fontFamily: 'Outfit, sans-serif' }}>
                                  {item.name}
                                </div>
                                <div style={{ fontSize: '13px', color: '#96A2BB', fontWeight: 400, lineHeight: '16px', fontFamily: 'Outfit, sans-serif' }}>
                                  {item.description}
                                </div>
                              </div>
                            </a>
                          );
                        })}
                        </div>
                      )}
                    </div>

                    {/* Free Tools Section */}
                    <div style={{ backgroundColor: '#F7F9FD', borderRadius: '8px', paddingLeft: '8px', paddingRight: '8px', paddingTop: '12px', paddingBottom: '12px' }}>
                      <div 
                        onClick={() => setIsMobileFreeToolsOpen(!isMobileFreeToolsOpen)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          paddingLeft: '8px',
                          paddingRight: '4px',
                          paddingTop: '0px',
                          paddingBottom: '0px',
                          cursor: 'pointer'
                        }}
                      >
                        <h3 style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#132E62',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          lineHeight: '16px',
                          fontFamily: 'Outfit, sans-serif',
                          flex: 1,
                          margin: 0
                        }}>
                          FREE TOOLS
                        </h3>
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          flexShrink: 0,
                          width: '16px',
                          height: '16px',
                          transform: isMobileFreeToolsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease'
                        }}>
                          <ChevronIcon />
                        </div>
                      </div>
                      {isMobileFreeToolsOpen && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>
                        {industryItems.map((item) => {
                          const Icon = item.icon;
                          const isSelected = selectedDropdownItem === item.name;
                          const isActive = activeMenuItem === item.name;
                          return (
                            <a
                              key={item.name}
                              href="#"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                transition: 'background-color 0.2s',
                                backgroundColor: isSelected ? '#EDF2FD' : (isActive ? '#E2EAFB' : 'transparent')
                              }}
                              onMouseDown={() => setActiveMenuItem(item.name)}
                              onMouseUp={() => setActiveMenuItem(null)}
                              onMouseLeave={() => setActiveMenuItem(null)}
                              onTouchStart={() => setActiveMenuItem(item.name)}
                              onTouchEnd={() => setActiveMenuItem(null)}
                              onClick={(e) => {
                                e.preventDefault();
                                if (item.name === 'Invoice Generator') {
                                  setSelectedDropdownItem(item.name);
                                  window.scrollTo(0, 0);
                                  navigate('/invoice-generator');
                                }
                                setIsMobileMenuOpen(false);
                                setIsMobileFeaturesOpen(false);
                              }}
                            >
                              <div style={{
                                padding: '6px',
                                borderRadius: '6px',
                                border: '1px solid #D8E6F8',
                                backgroundColor: '#FFFFFF',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                              }}>
                                <Icon size={14} style={{ color: '#2860CC' }} />
                              </div>
                              <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '15px', color: '#132E62', lineHeight: '18px', fontWeight: 400 }}>
                                  {item.name}
                                </div>
                                <div style={{ fontSize: '13px', color: '#96A2BB', lineHeight: '16px', fontWeight: 400 }}>
                                  {item.description}
                                </div>
                              </div>
                            </a>
                          );
                        })}
                        </div>
                      )}
                    </div>
                  </div>
              </li>
              
              {/* Industries with Dropdown */}
              <li>
                <div
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    paddingLeft: '8px',
                    paddingRight: '12px',
                    paddingTop: '8px',
                    paddingBottom: '4px',
                    backgroundColor: 'transparent',
                    color: '#757D8E',
                    borderRadius: '8px',
                    fontSize: '15px',
                    fontWeight: 400,
                    fontFamily: 'Outfit, sans-serif',
                    lineHeight: '22.5px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    pointerEvents: 'none'
                  }}
                >
                  Industry Solutions
                </div>
                
                {/* Industries Dropdown Content - Always Visible */}
                <div style={{ marginTop: '0px', paddingLeft: '8px', paddingRight: '8px', paddingBottom: '8px' }}>
                    <div style={{ backgroundColor: '#F7F9FD', borderRadius: '8px', paddingLeft: '8px', paddingRight: '8px', paddingTop: '12px', paddingBottom: '12px' }}>
                      <div 
                        onClick={() => setIsMobileIndustriesListOpen(!isMobileIndustriesListOpen)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          paddingLeft: '8px',
                          paddingRight: '4px',
                          marginBottom: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        <h3 style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#132E62',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          lineHeight: '16px',
                          fontFamily: 'Outfit, sans-serif',
                          flex: 1
                        }}>
                          INDUSTRIES
                        </h3>
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          width: '16px',
                          height: '16px',
                          transform: isMobileIndustriesListOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease'
                        }}>
                          <ChevronIcon />
                        </div>
                      </div>
                      {isMobileIndustriesListOpen && (
                        <>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {industriesList.map((item) => {
                          const Icon = item.icon;
                          const isSelected = selectedDropdownItem === item.name;
                          const isActive = activeMenuItem === item.name;
                          return (
                            <a
                              key={item.name}
                              href="#"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                transition: 'background-color 0.2s',
                                backgroundColor: isSelected ? '#EDF2FD' : (isActive ? '#E2EAFB' : 'transparent')
                              }}
                              onMouseDown={() => setActiveMenuItem(item.name)}
                              onMouseUp={() => setActiveMenuItem(null)}
                              onMouseLeave={() => setActiveMenuItem(null)}
                              onTouchStart={() => setActiveMenuItem(item.name)}
                              onTouchEnd={() => setActiveMenuItem(null)}
                              onClick={(e) => {
                                e.preventDefault();
                                setSelectedDropdownItem(item.name);
                                if (item.name === 'Freelancers') {
                                  navigate('/freelance');
                                }
                                setIsMobileMenuOpen(false);
                                setIsMobileIndustriesOpen(false);
                              }}
                            >
                              <div style={{
                                padding: '6px',
                                borderRadius: '6px',
                                border: '1px solid #D8E6F8',
                                backgroundColor: '#FFFFFF',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                              }}>
                                <Icon size={14} style={{ color: '#2860CC' }} />
                              </div>
                              <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '15px', color: '#132E62', fontWeight: 400, lineHeight: '18px', fontFamily: 'Outfit, sans-serif' }}>
                                  {item.name}
                                </div>
                                <div style={{ fontSize: '13px', color: '#96A2BB', fontWeight: 400, lineHeight: '16px', fontFamily: 'Outfit, sans-serif' }}>
                                  {item.description}
                                </div>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                      
                      {/* More Industries Button */}
                      <button
                        style={{
                          width: '100%',
                          marginTop: '12px',
                          padding: '10px 12px',
                          backgroundColor: '#F5F8FD',
                          color: '#2860CC',
                          borderRadius: '8px',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: 400,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          transition: 'background-color 0.2s'
                        }}
                        onClick={() => {
                          window.scrollTo(0, 0);
                          setLastCommittedMenuItem('Industries');
                          navigate('/industries');
                          setIsMobileMenuOpen(false);
                          setIsMobileIndustriesOpen(false);
                        }}
                      >
                        More Industries
                        <ArrowRight size={14} />
                      </button>
                        </>
                      )}
                    </div>
                  </div>
              </li>
            </ul>
          </nav>
          <div style={{ padding: '12px', borderTop: '1px solid #E8EDF5', backgroundColor: '#FFFFFF', zIndex: 10 }}>
            <Ai />
          </div>
        </div>
      </div>

      <header 
        className="fixed top-0 z-[100] w-full transition-all duration-300" 
        style={{ 
          backgroundColor: isNearBottom ? 'rgba(255, 255, 255, 0.95)' : 'rgba(252, 253, 254, 0.4)',
          backdropFilter: isNearBottom ? 'blur(20px)' : 'blur(160px)',
          WebkitBackdropFilter: isNearBottom ? 'blur(20px)' : 'blur(160px)'
        }}
      >
        <div className="px-[12px] md:px-[12px] py-4 mx-[12px] md:mx-[24px] my-[0px]">
        <div className="flex items-center justify-between md:justify-between">
          {/* Mobile Menu Button - Left on mobile */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 transition-colors order-1"
            style={{ 
              color: '#2860CC',
              background: 'none',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo - Center on mobile, left on desktop */}
          <div className="h-10 md:h-12 flex items-center order-2 md:order-1 absolute left-1/2 -translate-x-1/2 md:relative md:left-auto md:translate-x-0 z-10">
            <img 
              src={logoImage} 
              alt="Mazu Logo" 
              className="h-full w-auto object-contain"
            />
          </div>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden md:flex flex-1 justify-center order-2">
            <ul className="flex items-center" style={{ gap: '42px' }}>
              {menuItems.map((item) => (
                <li key={item}>
                  {item === 'Home' ? (
                    <button
                      onClick={() => {
                        window.scrollTo(0, 0);
                        setSelectedMenuItem('Home');
                        setLastCommittedMenuItem('Home');
                        navigate('/');
                      }}
                      className="transition-colors inline-flex items-center gap-1"
                      style={{ 
                        fontSize: '16px',
                        fontWeight: 400,
                        color: selectedMenuItem === 'Home' ? '#2860CC' : '#757D8E',
                        verticalAlign: 'middle',
                        cursor: 'pointer',
                        background: 'none',
                        border: 'none'
                      }}
                      onMouseEnter={(e) => {
                        if (selectedMenuItem !== 'Home') {
                          e.currentTarget.style.color = '#606776';
                        } else {
                          e.currentTarget.style.color = '#1F4A9E';
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = selectedMenuItem === 'Home' ? '#2860CC' : '#757D8E';
                      }}
                    >
                      <span>{item}</span>
                    </button>
                  ) : item === 'Features' ? (
                    <Popover open={isDropdownOpen} onOpenChange={(open) => {
                      setIsDropdownOpen(open);
                      if (open) {
                        setSelectedMenuItem('Features');
                      } else {
                        // When closing, revert to last committed selection
                        setSelectedMenuItem(lastCommittedMenuItem);
                      }
                    }}>
                      <PopoverTrigger asChild>
                        <button
                          onClick={() => setSelectedMenuItem('Features')}
                          className="transition-colors inline-flex items-center gap-1"
                          style={{ 
                            fontSize: '16px',
                            fontWeight: 400,
                            color: selectedMenuItem === 'Features' ? '#2860CC' : '#757D8E',
                            verticalAlign: 'middle',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 0
                          }}
                          onMouseEnter={(e) => {
                            if (selectedMenuItem !== 'Features') {
                              e.currentTarget.style.color = '#606776';
                            } else {
                              e.currentTarget.style.color = '#1F4A9E';
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = selectedMenuItem === 'Features' ? '#2860CC' : '#757D8E';
                          }}
                        >
                          <span>{item}</span>
                          <ChevronDown 
                            size={16} 
                            strokeWidth={2} 
                            style={{ 
                              marginTop: '1px',
                              transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.2s ease'
                            }} 
                          />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent 
                        className="p-0 border-0 shadow-lg"
                        style={{ 
                          borderRadius: '12px',
                          gap: "8px",
                          backgroundColor: '#FFFFFF',
                          width: 'fit-content',
                          paddingRight: '0'
                        }}
                        align="center"
                        sideOffset={12}
                      >
                        <div className="grid grid-cols-4 gap-[4px]" style={{ width: '1200px' }}>
                          {/* Category Column */}
                          <div className="px-[12px] mx-[4px] my-[0px] px-[4px] py-[12px]">
                            <h3 
                              className="mb-2"
                              style={{
                                fontSize: '14px',
                                fontWeight: 600,
                                color: '#132E62',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                              }}
                            >
                              CATEGORY
                            </h3>
                            <div className="space-y-3">
                              {categoryItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <a
                                    key={item.name}
                                    href="#"
                                    className="group flex items-center gap-3 rounded-md transition-colors hover:bg-[#F7F9FD] py-[4px] px-[8px] p-[8px]"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      if (item.name === 'GST-Invoicing' || item.name === 'GST Invoicing & E-Way Bills') {
                                        window.scrollTo(0, 0);
                                        navigate('/gst-invoicing');
                                      }
                                      setIsDropdownOpen(false);
                                    }}
                                  >
                                    <div 
                                      className="transition-colors group-hover:bg-[#F3F6FC]"
                                      style={{
                                        padding: '8px',
                                        borderRadius: '6px',
                                        border: '1px solid #D8E6F8',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                      }}>
                                      <Icon size={18} style={{ color: '#2860CC' }} />
                                    </div>
                                    <span style={{ fontSize: '14px', color: '#132E62', display: 'flex', flexDirection: 'column', gap: '2px' }} className="font-normal group-hover:font-medium transition-all">
                                      <span className="text-[15px]">{item.name}</span>
                                      <span style={{ fontSize: '13px', color: '#96A2BB', fontWeight: 400 }}>{item.description}</span>
                                    </span>
                                    {item.showFreeTag && (
                                      <span 
                                        style={{
                                          fontSize: '12px',
                                          fontWeight: 500,
                                          color: '#2860CC',
                                          backgroundColor: '#F2F6FC',
                                          border: '1px solid #D6E2F5',
                                          borderRadius: '6px',
                                          paddingLeft: '6px',
                                          paddingRight: '6px',
                                          paddingTop: '2px',
                                          paddingBottom: '2px'
                                        }}
                                        className="ml-auto"
                                      >
                                        FREE
                                      </span>
                                    )}
                                  </a>
                                );
                              })}
                            </div>
                          </div>

                          {/* Industry Column - Spans 2 columns */}
                          <div className="col-span-2 px-[12px] rounded-[0px] mx-[4px] my-[0px] px-[8px] py-[12px]">
                            <h3 
                              className="mb-2"
                              style={{
                                fontSize: '14px',
                                fontWeight: 600,
                                color: '#132E62',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                              }}
                            >
                              FREE TOOLS
                            </h3>
                            <div className="grid grid-cols-2 gap-[8px]">
                              {industryItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <a
                                    key={item.name}
                                    href="#"
                                    className="group flex items-center gap-3 rounded-md transition-colors hover:bg-[#F7F9FD] m-[0px] py-[4px] px-[8px] py-[6px]"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      if (item.name === 'Invoice Generator') {
                                        window.scrollTo(0, 0);
                                        navigate('/invoice-generator');
                                      }
                                      setIsDropdownOpen(false);
                                    }}
                                  >
                                    <div 
                                      className="transition-colors group-hover:bg-[#F3F6FC]"
                                      style={{
                                        padding: '8px',
                                        borderRadius: '6px',
                                        border: '1px solid #D8E6F8',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                      }}>
                                      <Icon size={18} style={{ color: '#2860CC' }} />
                                    </div>
                                    <span style={{ fontSize: '14px', color: '#132E62', display: 'flex', flexDirection: 'column', gap: '1px' }} className="font-normal group-hover:font-medium transition-all">
                                      <span className="text-[15px]">{item.name}</span>
                                      <span style={{ fontSize: '13px', color: '#96A2BB', fontWeight: 400 }}>{item.description}</span>
                                    </span>
                                  </a>
                                );
                              })}
                            </div>
                          </div>

                          {/* Devices Column */}
                          <div className="pl-[12px] pr-0 p-[12px] mr-0 my-[0px]" style={{ backgroundColor: '#F7F9FD', borderTopRightRadius: '12px', borderBottomRightRadius: '12px', paddingTop: '12px', width: 'calc(100% - 16px)', marginLeft: 'auto' }}>
                            <div className="flex flex-col items-center justify-start h-full">
                              <img
                                src={devicesImage}
                                alt="Accounting across devices"
                                className="w-full h-auto rounded-md mb-4"
                                style={{ maxWidth: '200px' }}
                              />
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#132E62', textAlign: 'center' }}>
                                  Accounting Across Devices
                                </h4>
                                <p style={{ fontSize: '13px', color: '#96A2BB', textAlign: 'center', lineHeight: '1.3' }}>
                                  Access your accounting anywhere, anytime on desktop, tablet, or mobile.
                                </p>
                              </div>
                              <div 
                                style={{ 
                                  display: 'flex', 
                                  flexDirection: 'row', 
                                  gap: '8px',
                                  marginTop: '12px',
                                  justifyContent: 'center' 
                                }}
                              >
                                <img src={googlePlayIcon} alt="Google Play" className="h-[32px] w-auto cursor-pointer" />
                                <img src={appleIcon} alt="App Store" className="h-[32px] w-auto cursor-pointer" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  ) : item === 'Industries' ? (
                    <Popover open={isIndustriesDropdownOpen} onOpenChange={(open) => {
                      setIsIndustriesDropdownOpen(open);
                      if (open) {
                        setSelectedMenuItem('Industries');
                      } else {
                        // When closing, revert to last committed selection
                        setSelectedMenuItem(lastCommittedMenuItem);
                      }
                    }}>
                      <PopoverTrigger asChild>
                        <button
                          onClick={() => setSelectedMenuItem('Industries')}
                          className="transition-colors inline-flex items-center gap-1"
                          style={{ 
                            fontSize: '16px',
                            fontWeight: 400,
                            color: selectedMenuItem === 'Industries' ? '#2860CC' : '#757D8E',
                            verticalAlign: 'middle',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 0
                          }}
                          onMouseEnter={(e) => {
                            if (selectedMenuItem !== 'Industries') {
                              e.currentTarget.style.color = '#606776';
                            } else {
                              e.currentTarget.style.color = '#1F4A9E';
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = selectedMenuItem === 'Industries' ? '#2860CC' : '#757D8E';
                          }}
                        >
                          <span>{item}</span>
                          <ChevronDown 
                            size={16} 
                            strokeWidth={2} 
                            style={{ 
                              marginTop: '1px',
                              transform: isIndustriesDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.2s ease'
                            }} 
                          />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent 
                        className="p-0 border-0 shadow-lg"
                        style={{ 
                          borderRadius: '12px',
                          gap: "8px",
                          backgroundColor: '#FFFFFF',
                          width: 'fit-content',
                          paddingRight: '0'
                        }}
                        align="center"
                        sideOffset={12}
                      >
                        <div className="grid grid-cols-4 gap-[4px]" style={{ width: '1200px' }}>
                          <div className="col-span-3 px-[12px] mx-[4px] my-[0px] px-[4px] py-[12px]">
                            <h3 
                              className="mb-2"
                              style={{
                                fontSize: '14px',
                                fontWeight: 600,
                                color: '#132E62',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                              }}
                            >
                              INDUSTRIES
                            </h3>
                            <div className="grid grid-cols-2 gap-x-[12px] gap-y-[12px] pt-[0px] pr-[0px] pb-[12px] pl-[0px]">
                              {industriesList.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <a
                                    key={item.name}
                                    href="#"
                                    className="group flex items-center gap-3 rounded-md transition-colors hover:bg-[#F7F9FD] m-[0px] py-[4px] px-[8px] py-[6px]"
                                    onClick={() => setIsIndustriesDropdownOpen(false)}
                                  >
                                    <div 
                                      className="transition-colors group-hover:bg-[#F3F6FC]"
                                      style={{
                                        padding: '8px',
                                        borderRadius: '6px',
                                        border: '1px solid #D8E6F8',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                      }}>
                                      <Icon size={18} style={{ color: '#2860CC' }} />
                                    </div>
                                    <span style={{ fontSize: '14px', color: '#132E62', display: 'flex', flexDirection: 'column', gap: '1px' }} className="font-normal group-hover:font-medium transition-all">
                                      <span className="text-[15px]">{item.name}</span>
                                      <span style={{ fontSize: '13px', color: '#96A2BB', fontWeight: 400 }}>{item.description}</span>
                                    </span>
                                  </a>
                                );
                              })}
                            </div>
                            <div className="flex justify-start mt-auto">
                              <button
                                className="flex items-center justify-center gap-2 px-6 py-2 transition-colors group w-full"
                                style={{
                                  backgroundColor: '#F5F8FD',
                                  color: '#2860CC',
                                  borderRadius: '8px',
                                  border: 'none',
                                  cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.backgroundColor = '#EEF3FC';
                                  e.currentTarget.style.color = '#2354B3';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor = '#F5F8FD';
                                  e.currentTarget.style.color = '#2860CC';
                                }}
                                onClick={() => {
                                  window.scrollTo(0, 0);
                                  setLastCommittedMenuItem('Industries');
                                  setIsIndustriesDropdownOpen(false);
                                  navigate('/industries');
                                }}
                              >
                                <span style={{ fontWeight: 400 }} className="group-hover:fontWeight- medium transition-all">More Industries</span>
                                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                              </button>
                            </div>
                          </div>

                          {/* Devices Column (Industries) */}
                          <div className="pl-[12px] pr-0 p-[12px] mr-0 my-[0px]" style={{ backgroundColor: '#F7F9FD', borderTopRightRadius: '12px', borderBottomRightRadius: '12px', paddingTop: '12px', width: 'calc(100% - 16px)', marginLeft: 'auto' }}>
                            <div className="flex flex-col items-center justify-start h-full">
                              <img
                                src={devicesImage}
                                alt="Accounting across devices"
                                className="w-full h-auto rounded-md mb-4"
                                style={{ maxWidth: '200px' }}
                              />
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#132E62', textAlign: 'center' }}>
                                  Accounting Across Devices
                                </h4>
                                <p style={{ fontSize: '13px', color: '#96A2BB', textAlign: 'center', lineHeight: '1.5' }}>
                                  Access your accounting anywhere, anytime on desktop, tablet, or mobile.
                                </p>
                              </div>
                              <div 
                                style={{ 
                                  display: 'flex', 
                                  flexDirection: 'row', 
                                  gap: '8px',
                                  marginTop: '12px',
                                  justifyContent: 'center' 
                                }}
                              >
                                <img src={googlePlayIcon} alt="Google Play" className="h-[32px] w-auto cursor-pointer" />
                                <img src={appleIcon} alt="App Store" className="h-[32px] w-auto cursor-pointer" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>
          
          {/* Desktop Sign In/Up Buttons */}
          <div className="hidden md:flex items-center gap-4 order-3">
             <Button
               variant="ghost"
               className="text-[#2860CC] hover:text-[#1F4A9E] hover:bg-transparent text-[16px] font-medium"
             >
               Sign In
             </Button>
             <Button
               className="bg-[#2860cc] hover:bg-[#2860cc] rounded-[8px] h-auto p-0 border-none"
             >
               <div className="flex flex-row items-center justify-center">
                 <div className="flex gap-[4px] items-center justify-center px-[24px] py-[8px] relative">
                   <p className="font-medium leading-[27px] relative shrink-0 text-[18px] text-center text-nowrap text-white">Sign Up</p>
                 </div>
               </div>
             </Button>
          </div>
        </div>
        </div>
      </header>
    </>
  );
}