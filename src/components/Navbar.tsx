import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, ShieldCheck, Menu, X, ArrowRight, ChevronDown, ChevronRight, Sparkles, Truck, Shield, Users, Warehouse, Factory, Briefcase } from 'lucide-react';
import { COMPANY_INFO, SERVICES_LIST } from '../data/companyData';
import { useCopyContact } from './CopyContext';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onOpenEnquiry: () => void;
}

const MOBILE_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'manpower-categories', label: 'Manpower Categories' },
  { id: 'industries', label: 'Industries We Serve' },
  { id: 'contact', label: 'Contact Us' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate, onOpenEnquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { copyText } = useCopyContact();

  const isServicesActive = currentRoute === 'services' || currentRoute.startsWith('service-');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      if (isServicesActive) {
        setMobileServicesExpanded(true);
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, isServicesActive]);

  const handleLink = (route: string) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'housekeeping-services':
        return <Sparkles className="w-4 h-4 text-[#F36B21]" />;
      case 'loading-unloading-services':
        return <Truck className="w-4 h-4 text-[#F36B21]" />;
      case 'security-services':
        return <Shield className="w-4 h-4 text-[#F36B21]" />;
      case 'logistics-warehouse':
        return <Warehouse className="w-4 h-4 text-[#F36B21]" />;
      case 'production-staffing':
        return <Factory className="w-4 h-4 text-[#F36B21]" />;
      case 'cost-effective-packages':
        return <Briefcase className="w-4 h-4 text-[#F36B21]" />;
      default:
        return <Users className="w-4 h-4 text-[#F36B21]" />;
    }
  };

  const renderDesktopNavButton = (id: string, label: string) => {
    const isActive = currentRoute === id;
    return (
      <button
        key={id}
        onClick={() => handleLink(id)}
        aria-current={isActive ? 'page' : undefined}
        className={`text-[13.5px] font-semibold transition-colors duration-150 relative py-1.5 px-1 cursor-pointer whitespace-nowrap shrink-0 ${
          isActive ? 'text-[#F36B21]' : 'text-[#343434] hover:text-[#F36B21]'
        }`}
      >
        {label}
        {isActive && (
          <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F36B21] rounded-full" />
        )}
      </button>
    );
  };

  return (
    <>
      {/* Top Utility Bar (Desktop) - Keeps Helpline & Compliance separate so main navbar stays spacious */}
      <div className="hidden lg:block bg-[#171717] text-gray-300 text-[11px] border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2F8B62]" />
            <span>100% Statutory Compliance (PF, ESIC, PT & LWF) • Pan-India Workforce Deployment</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${COMPANY_INFO.emails.primary}`}
              onClick={(e) => {
                e.preventDefault();
                copyText(COMPANY_INFO.emails.primary, 'email');
              }}
              title="Click to copy email"
              className="flex items-center gap-1.5 hover:text-[#F36B21] transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#F36B21]" />
              <span>{COMPANY_INFO.emails.primary}</span>
            </a>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              onClick={(e) => {
                e.preventDefault();
                copyText(COMPANY_INFO.phoneFormatted, 'phone');
              }}
              title="Click to copy phone number"
              className="flex items-center gap-1.5 font-bold text-white hover:text-[#F36B21] transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-[#F36B21]" />
              <span>24/7 Helpline: {COMPANY_INFO.phoneFormatted}</span>
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 bg-white/95 backdrop-blur-md ${
          isScrolled ? 'shadow-md border-b border-[#E8E4DC]' : 'border-b border-[#E8E4DC]/80'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-8 h-[64px] sm:h-[74px] flex items-center justify-between gap-2 sm:gap-6">
          {/* Brand Logo - SRI LAXMI ENTERPRISES Pvt Ltd */}
          <button
            onClick={() => handleLink('home')}
            className="flex items-center gap-2 sm:gap-3 group focus:outline-none focus:ring-2 focus:ring-[#F36B21] rounded-xs cursor-pointer text-left min-w-0 shrink"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#171717] rounded-xs flex items-center justify-center text-white relative shadow-xs group-hover:bg-[#F36B21] transition-colors duration-200 shrink-0">
              <span className="font-extrabold text-[11px] sm:text-sm tracking-tighter text-[#F36B21] group-hover:text-white transition-colors">SLE</span>
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#F36B21] group-hover:bg-[#171717] rounded-xs"></div>
            </div>
            <div className="flex flex-col text-left min-w-0">
              <span className="font-extrabold text-[12px] sm:text-base xl:text-[17px] leading-tight text-[#171717] tracking-tight font-sans truncate">
                SRI LAXMI <span className="text-[#F36B21]">ENTERPRISES Pvt Ltd</span>
              </span>
              <span className="text-[8.5px] sm:text-[10px] font-bold text-[#777777] uppercase tracking-wider truncate">
                Workforce & Staffing Solutions
              </span>
            </div>
          </button>

          {/* Desktop Navigation Menu - Spacious & Uncluttered */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-9">
            {renderDesktopNavButton('home', 'Home')}
            {renderDesktopNavButton('about', 'About Us')}

            {/* 3. Services Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="true"
                aria-current={isServicesActive ? 'page' : undefined}
                className={`text-[13.5px] font-semibold transition-colors duration-150 relative py-1.5 px-1 flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 ${
                  isServicesActive ? 'text-[#F36B21]' : 'text-[#343434] hover:text-[#F36B21]'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                {isServicesActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F36B21] rounded-full" />
                )}
              </button>

              {/* Dropdown Content with hover bridge (pt-2) */}
              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 pt-2 z-50">
                  <div className="w-80 bg-white shadow-xl border border-[#E8E4DC] rounded-xs p-2 animate-fadeIn">
                    <div className="px-3 py-2 border-b border-[#F7F5EF] flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777]">
                        Core Capabilities
                      </span>
                      <button
                        onClick={() => handleLink('services')}
                        className="text-[11px] font-bold text-[#F36B21] hover:underline cursor-pointer"
                      >
                        View All ({SERVICES_LIST.length})
                      </button>
                    </div>

                    <div className="py-1 max-h-[calc(100vh-220px)] overflow-y-auto">
                      {SERVICES_LIST.map((srv) => {
                        const isItemActive = currentRoute === `service-${srv.id}`;
                        return (
                          <button
                            key={srv.id}
                            onClick={() => handleLink(`service-${srv.id}`)}
                            className={`w-full flex items-start gap-3 p-2.5 rounded-xs transition-colors text-left group cursor-pointer ${
                              isItemActive ? 'bg-[#FFF0E5]' : 'hover:bg-[#FFF0E5]/60'
                            }`}
                          >
                            <div className={`w-7 h-7 rounded-xs flex items-center justify-center shrink-0 border border-[#E8E4DC] mt-0.5 ${
                              isItemActive ? 'bg-white' : 'bg-[#F7F5EF] group-hover:bg-white'
                            }`}>
                              {getServiceIcon(srv.id)}
                            </div>
                            <div className="min-w-0">
                              <div className={`text-xs font-bold transition-colors leading-tight ${
                                isItemActive ? 'text-[#F36B21]' : 'text-[#171717] group-hover:text-[#F36B21]'
                              }`}>
                                {srv.title}
                              </div>
                              <div className="text-[10px] text-[#777777] line-clamp-1 mt-0.5">
                                {srv.shortDesc}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="p-2 border-t border-[#F7F5EF] bg-[#F7F5EF]/60 rounded-xs">
                      <button
                        onClick={() => handleLink('services')}
                        className="w-full text-center text-xs font-bold text-[#F36B21] hover:text-[#D95610] py-1.5 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Explore All Service Pages</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {renderDesktopNavButton('manpower-categories', 'Manpower')}
            {renderDesktopNavButton('industries', 'Industries')}
            {renderDesktopNavButton('contact', 'Contact')}
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              onClick={(e) => {
                e.preventDefault();
                copyText(COMPANY_INFO.phoneFormatted, 'phone');
              }}
              aria-label="Copy 24/7 Helpline number"
              title="Click to copy phone number"
              className="lg:hidden w-9 h-9 rounded-xs bg-[#FFF0E5] flex items-center justify-center text-[#F36B21] hover:bg-[#F36B21] hover:text-white transition-colors cursor-pointer"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenEnquiry}
              className="bg-[#F36B21] hover:bg-[#D95610] text-white text-[12px] xl:text-[13px] font-bold px-4 xl:px-5 py-2.5 rounded-xs transition-all duration-150 flex items-center gap-2 shadow-xs cursor-pointer hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              <span>GET A QUOTE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
            <button
              onClick={onOpenEnquiry}
              className="md:hidden bg-[#F36B21] hover:bg-[#D95610] text-white text-[10.5px] sm:text-[11px] font-bold px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xs cursor-pointer whitespace-nowrap"
            >
              ENQUIRE
            </button>
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-[#F7F5EF] border border-[#E8E4DC] text-[#171717] hover:text-[#F36B21] hover:border-[#F36B21] focus:outline-none focus:ring-2 focus:ring-[#F36B21] rounded-xs cursor-pointer transition-colors shrink-0"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 lg:hidden flex justify-end animate-fadeIn"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between p-5 sm:p-6 animate-slideLeft overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E8E4DC]">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-[#171717] rounded-xs flex items-center justify-center text-[#F36B21] font-black text-xs">
                    SLE
                  </div>
                  <div>
                    <span className="font-extrabold text-sm text-[#171717] block leading-tight">SRI LAXMI</span>
                    <span className="text-[9px] uppercase font-bold text-[#F36B21]">ENTERPRISES Pvt Ltd</span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-gray-500 hover:text-[#171717] cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Items */}
              <nav aria-label="Mobile navigation" className="py-3 space-y-1">
                {MOBILE_NAV_ITEMS.slice(0, 2).map((item) => {
                  const isActive = currentRoute === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleLink(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold rounded-xs transition-colors text-left cursor-pointer ${
                        isActive ? 'bg-[#FFF0E5] text-[#F36B21]' : 'text-[#343434] hover:bg-[#F7F5EF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#F36B21]' : 'text-gray-400'}`} />
                    </button>
                  );
                })}

                {/* Services Accordion */}
                <div>
                  <button
                    onClick={() => setMobileServicesExpanded((prev) => !prev)}
                    aria-expanded={mobileServicesExpanded}
                    className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold rounded-xs transition-colors text-left cursor-pointer ${
                      isServicesActive ? 'bg-[#FFF0E5] text-[#F36B21]' : 'text-[#343434] hover:bg-[#F7F5EF]'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isServicesActive ? 'text-[#F36B21]' : 'text-gray-400'} ${mobileServicesExpanded ? 'rotate-180' : ''}`} />
                  </button>

                  {mobileServicesExpanded && (
                    <div className="pl-4 pr-1 py-1 space-y-1 bg-[#F7F5EF]/60 rounded-xs my-1">
                      <button
                        onClick={() => handleLink('services')}
                        className={`w-full text-left text-xs font-bold py-1.5 px-2 hover:underline cursor-pointer ${
                          currentRoute === 'services' ? 'text-[#D95610] underline' : 'text-[#F36B21]'
                        }`}
                      >
                        • All Services Overview
                      </button>
                      {SERVICES_LIST.map((srv) => {
                        const isItemActive = currentRoute === `service-${srv.id}`;
                        return (
                          <button
                            key={srv.id}
                            onClick={() => handleLink(`service-${srv.id}`)}
                            className={`w-full text-left text-xs py-1.5 px-2 flex items-center gap-1.5 rounded-xs cursor-pointer ${
                              isItemActive
                                ? 'bg-[#FFF0E5] text-[#F36B21] font-semibold'
                                : 'text-[#555555] hover:text-[#F36B21]'
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isItemActive ? 'bg-[#F36B21]' : 'bg-[#E8E4DC]'}`}></span>
                            <span className="line-clamp-1">{srv.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {MOBILE_NAV_ITEMS.slice(2).map((item) => {
                  const isActive = currentRoute === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleLink(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold rounded-xs transition-colors text-left cursor-pointer ${
                        isActive ? 'bg-[#FFF0E5] text-[#F36B21]' : 'text-[#343434] hover:bg-[#F7F5EF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#F36B21]' : 'text-gray-400'}`} />
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Mobile Footer CTAs */}
            <div className="pt-4 border-t border-[#E8E4DC] space-y-3">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                onClick={(e) => {
                  e.preventDefault();
                  copyText(COMPANY_INFO.phoneFormatted, 'phone');
                }}
                className="flex items-center gap-3 p-3 bg-[#F7F5EF] rounded-xs cursor-pointer hover:bg-[#FFF0E5]/60 transition-colors"
              >
                <div className="w-8 h-8 rounded-xs bg-[#FFF0E5] flex items-center justify-center text-[#F36B21]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[9px] font-bold text-[#777777] uppercase">Helpline Support</div>
                  <div className="text-xs font-bold text-[#171717]">{COMPANY_INFO.phoneFormatted}</div>
                </div>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full bg-[#F36B21] hover:bg-[#D95610] text-white font-bold py-2.5 rounded-xs text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <span>REQUEST MANPOWER</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
