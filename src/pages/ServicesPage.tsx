import React, { useState } from 'react';
import { SERVICES_LIST, ServiceItem } from '../data/companyData';
import { ArrowRight, CheckCircle2, ShieldCheck, ChevronRight, Sparkles, Building2, Layers } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { RevealSection } from '../components/RevealSection';

interface ServicesPageProps {
  onSelectService: (serviceId: string) => void;
  onOpenEnquiry: (serviceTitle?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onSelectService,
  onOpenEnquiry
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: `All Services (${SERVICES_LIST.length})` },
    { id: 'Facility Management', label: 'Facility Management' },
    { id: 'Supply Chain & Logistics', label: 'Supply Chain & Logistics' },
    { id: 'Asset & Personnel Protection', label: 'Security & Protection' },
    { id: 'Talent Acquisition & Deployment', label: 'Manpower Sourcing' },
  ];

  const filteredServices = SERVICES_LIST.filter(s => {
    if (activeFilter === 'all') return true;
    return s.category === activeFilter;
  });

  return (
    <div className="bg-[#F7F5EF] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#171717] bg-dark-grid text-white py-16 sm:py-20 lg:py-24 border-b border-white/10 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
            <span className="hover:text-white cursor-pointer" onClick={() => window.location.hash = '#/'}>Home</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#F36B21]" />
            <span className="text-[#F36B21] font-semibold">Our Services</span>
          </div>

          <RevealSection direction="up" delay={40}>
            <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#F36B21]/20 border border-[#F36B21]/40 px-3 py-1 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21]">
                COMPREHENSIVE OUTSOURCING SOLUTIONS
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5 text-white font-sans">
              OUR RELIABLE <span className="text-[#F36B21]">SERVICES</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal mb-8 max-w-2xl">
              SRI LAXMI ENTERPRISES Pvt Ltd provides complete end-to-end contractual staffing, corporate housekeeping, loading & unloading, security guarding, and industrial support solutions across India.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenEnquiry()}
                className="bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xs transition-all flex items-center gap-2 shadow-sm cursor-pointer hover:-translate-y-0.5"
              >
                <span>REQUEST CUSTOM WORKFORCE QUOTE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 2. Filter Bar & Services Grid */}
      <section className="py-16 sm:py-20 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xs transition-colors cursor-pointer border ${
                activeFilter === cat.id
                  ? 'bg-[#171717] text-white border-[#171717]'
                  : 'bg-white text-[#555555] border-[#E8E4DC] hover:border-[#F36B21] hover:text-[#171717]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 8 Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => (
            <RevealSection key={service.id} delay={(index % 3) * 85} className="h-full">
              <div
                className="h-full bg-white rounded-xs border border-[#E8E4DC] hover:border-[#F36B21] shadow-[0_4px_20px_rgba(25,25,25,0.04)] hover:shadow-[0_12px_36px_rgba(243,107,33,0.12)] transition-all duration-200 overflow-hidden flex flex-col justify-between group"
              >
              <div>
                {/* Image Header with Badge */}
                <div className="relative h-52 w-full overflow-hidden bg-gray-100">
                  <SafeImage
                    src={service.imageUrl}
                    alt={service.title}
                    category="warehouse"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 bg-[#171717]/85 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs border border-white/10">
                    {service.category}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="text-lg font-extrabold leading-tight text-white group-hover:text-[#F36B21] transition-colors">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mb-5">
                    {service.shortDesc}
                  </p>

                  {/* Sub-services Scopes list */}
                  <div className="space-y-1.5 pt-4 border-t border-[#F7F5EF] mb-4">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#777777] block mb-2">
                      Scopes Included:
                    </span>
                    {service.subServices.slice(0, 3).map((sub, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs text-[#343434]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2F8B62] shrink-0" />
                        <span className="line-clamp-1">{sub.title}</span>
                      </div>
                    ))}
                    {service.subServices.length > 3 && (
                      <div className="text-[10px] text-[#F36B21] font-bold pl-5">
                        +{service.subServices.length - 3} more sub-services
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => onSelectService(service.id)}
                  className="flex-1 bg-[#F7F5EF] hover:bg-[#F36B21] hover:text-white text-[#171717] text-xs font-bold uppercase tracking-wider py-2.5 rounded-xs transition-colors flex items-center justify-center gap-1.5 border border-[#E8E4DC] hover:border-[#F36B21] cursor-pointer"
                >
                  <span>VIEW DETAILS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onOpenEnquiry(service.title)}
                  className="bg-[#171717] hover:bg-black text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2.5 rounded-xs transition-colors cursor-pointer"
                  title="Quick Enquiry"
                >
                  QUOTE
                </button>
              </div>

              </div>
            </RevealSection>
          ))}
        </div>

      </section>
    </div>
  );
};
