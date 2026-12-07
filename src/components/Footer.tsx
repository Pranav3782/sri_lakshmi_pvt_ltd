import React from 'react';
import { ArrowUp, Phone, Mail, MapPin, ShieldCheck, ChevronRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES_LIST } from '../data/companyData';
import { useCopyContact } from './CopyContext';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { copyText } = useCopyContact();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#171717] text-white pt-16 sm:pt-20 pb-12 border-t border-white/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          
          {/* Column 1: Company Profile (4 cols) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/assets/logo.png"
                alt="SRI LAXMI ENTERPRISES SERVICE Logo"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain shrink-0"
              />
              <div>
                <span className="font-extrabold text-base sm:text-lg text-white block leading-tight font-sans">
                  SRI LAXMI <span className="text-[#F36B21]">ENTERPRISES SERVICE</span>
                </span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Workforce & Staffing Solutions
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6">
              A leading provider of comprehensive contractual manpower, corporate housekeeping, loading & unloading, industrial security, and facility management solutions across India.
            </p>

            <div className="bg-[#222222] p-4 rounded-xs border-l-3 border-[#F36B21] text-xs text-gray-300">
              <span className="text-[#F36B21] font-bold block mb-1 uppercase tracking-wider text-[10px]">
                Core Philosophy
              </span>
              <p className="italic">
                “Do What You Commit” — 100% adherence to timely statutory legal compliance with zero client botheration.
              </p>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21]"></span>
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              {[
                { label: 'Home', route: 'home' },
                { label: 'About Us', route: 'about' },
                { label: 'Our Services', route: 'services' },
                { label: 'Manpower Categories', route: 'manpower-categories' },
                { label: 'Industries We Serve', route: 'industries' },
                { label: 'Contact Us', route: 'contact' },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(link.route)}
                    className="hover:text-[#F36B21] transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-[#F36B21]" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Specialized Services (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21]"></span>
              Featured Services
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              {SERVICES_LIST.slice(0, 6).map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => onNavigate(`service-${srv.id}`)}
                    className="hover:text-[#F36B21] transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-gray-500 shrink-0" />
                    <span className="line-clamp-1">{srv.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Office (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21]"></span>
              Registered Office
            </h4>
            
            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.registeredOffice.addressLine1}, {COMPANY_INFO.registeredOffice.building}, {COMPANY_INFO.registeredOffice.cityStateZip}
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {COMPANY_INFO.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s+/g, '')}`}
                      onClick={(e) => {
                        e.preventDefault();
                        copyText(ph, 'phone');
                      }}
                      title="Click to copy phone number"
                      className="hover:text-[#F36B21] transition-colors font-bold text-white cursor-pointer"
                    >
                      {ph}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-0.5 min-w-0">
                  <a
                    href={`mailto:${COMPANY_INFO.emails.primary}`}
                    onClick={(e) => {
                      e.preventDefault();
                      copyText(COMPANY_INFO.emails.primary, 'email');
                    }}
                    title="Click to copy email"
                    className="hover:text-[#F36B21] transition-colors break-all cursor-pointer"
                  >
                    {COMPANY_INFO.emails.primary}
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.operations}`}
                    onClick={(e) => {
                      e.preventDefault();
                      copyText(COMPANY_INFO.emails.operations, 'email');
                    }}
                    title="Click to copy email"
                    className="hover:text-[#F36B21] transition-colors text-gray-400 break-all cursor-pointer"
                  >
                    {COMPANY_INFO.emails.operations}
                  </a>
                </div>
              </div>

              <div className="text-[11px] text-gray-400 pt-1">
                Proprietor: <span className="text-white font-semibold">{COMPANY_INFO.proprietor}</span> ({COMPANY_INFO.subBrand})
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2 text-[11px] text-gray-400">
              <ShieldCheck className="w-4 h-4 text-[#2F8B62]" />
              <span>Full statutory labor legal compliance</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            © {new Date().getFullYear()} <strong>SRI LAXMI ENTERPRISES SERVICE</strong> All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[11px] text-gray-500 hidden sm:inline">
              Telangana Corporate Registry • ISO Compliance Aligned
            </span>
            <button
              onClick={scrollToTop}
              className="bg-[#222222] hover:bg-[#F36B21] text-white hover:text-white px-3 py-1.5 rounded-xs transition-colors flex items-center gap-1.5 text-[11px] font-bold cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
