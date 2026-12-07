import React, { useState } from 'react';
import { 
  Users, Warehouse, BadgePercent, Cpu, GraduationCap, Clock, 
  TrendingUp, Scale, ArrowRight, X, CheckCircle2, Shield, Sparkles, Truck, Factory
} from 'lucide-react';
import { SERVICES_LIST, ServiceItem } from '../data/companyData';
import { SafeImage } from './SafeImage';
import { RevealSection } from './RevealSection';

interface ServicesProps {
  onRequestQuoteForService: (serviceId: string) => void;
  onNavigateToService?: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesProps> = ({ 
  onRequestQuoteForService,
  onNavigateToService
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-[#F36B21]" />;
      case 'Truck':
        return <Truck className="w-4 h-4 text-[#F36B21]" />;
      case 'Shield':
        return <Shield className="w-4 h-4 text-[#F36B21]" />;
      case 'Warehouse':
        return <Warehouse className="w-4 h-4 text-[#F36B21]" />;
      case 'Factory':
        return <Factory className="w-4 h-4 text-[#F36B21]" />;
      case 'BadgePercent':
        return <BadgePercent className="w-4 h-4 text-[#F36B21]" />;
      default:
        return <Users className="w-4 h-4 text-[#F36B21]" />;
    }
  };

  return (
    <section id="services" className="bg-[#F7F5EF] py-20 sm:py-24 lg:py-28 border-b border-[#E8E4DC]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
                WHAT WE DO
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#171717] tracking-tight leading-tight">
              OUR RELIABLE <span className="text-[#F36B21]">SERVICES</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#555555] max-w-md font-normal leading-relaxed">
            SRI LAXMI ENTERPRISES Pvt Ltd delivers customized manpower, housekeeping, loading/unloading, security, and industrial support solutions on a contractual basis with guaranteed legal compliance.
          </p>
        </div>

        {/* 8-Card Grid (4 cols on lg, 2 on sm, 1 on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_LIST.map((service, index) => (
            <RevealSection key={service.id} delay={index * 70} className="h-full">
              <div
                className="h-full group bg-white rounded-xs border border-[#E8E4DC] hover:border-[#F36B21] transition-all duration-200 overflow-hidden shadow-[0_4px_18px_rgba(25,25,25,0.04)] hover:shadow-[0_12px_32px_rgba(243,107,33,0.12)] flex flex-col justify-between"
              >
              <div>
                {/* Image Frame (approx 45% height) */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                  <SafeImage
                    src={service.imageUrl}
                    alt={service.title}
                    category="warehouse"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Category Pill Over Image */}
                  <div className="absolute top-3 left-3 bg-[#171717]/85 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs flex items-center gap-1.5 border border-white/10">
                    <span>{getServiceIcon(service.iconName)}</span>
                    <span>{service.category}</span>
                  </div>

                  {/* Index badge */}
                  <div className="absolute bottom-3 right-3 text-white/80 font-black text-xs tracking-widest bg-black/40 px-2 py-0.5 rounded-xs">
                    0{index + 1}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-5">
                  <h3 className="text-base font-extrabold text-[#171717] leading-snug mb-2.5 group-hover:text-[#F36B21] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-[#555555] leading-relaxed line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-5 pb-5 pt-3 border-t border-[#F7F5EF] flex items-center justify-between gap-2">
                {onNavigateToService ? (
                  <button
                    onClick={() => onNavigateToService(service.id)}
                    className="text-xs font-bold uppercase tracking-wider text-[#171717] hover:text-[#F36B21] flex items-center gap-1 cursor-pointer"
                  >
                    <span>DETAILS</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F36B21]" />
                  </button>
                ) : (
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-bold uppercase tracking-wider text-[#171717] group-hover:text-[#F36B21] flex items-center gap-1 cursor-pointer"
                  >
                    <span>LEARN MORE</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F36B21]" />
                  </button>
                )}

                <button
                  onClick={() => onRequestQuoteForService(service.id)}
                  className="bg-[#171717] hover:bg-[#F36B21] text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-xs transition-colors cursor-pointer"
                >
                  ENQUIRE
                </button>
              </div>
              </div>
            </RevealSection>
          ))}
        </div>

      </div>

      {/* Service Detail Quick Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-xs max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8E4DC] relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 p-1.5 text-gray-400 hover:text-[#171717] rounded-xs cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21]">
                {selectedService.category}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-[#171717] mb-4">
              {selectedService.title}
            </h3>

            {/* Modal Image */}
            <div className="h-52 w-full rounded-xs overflow-hidden mb-5 border border-[#E8E4DC]">
              <SafeImage
                src={selectedService.imageUrl}
                alt={selectedService.title}
                category="warehouse"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Descriptions */}
            <p className="text-sm text-[#343434] leading-relaxed mb-5">
              {selectedService.fullDesc}
            </p>

            {/* Sub Services */}
            <div className="bg-[#F7F5EF] p-4 rounded-xs border border-[#E8E4DC] mb-6">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#171717] mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F36B21]" />
                Key Deliverables & Scopes Included
              </h4>
              <div className="space-y-2">
                {selectedService.subServices.map((sub, sIdx) => (
                  <div key={sIdx} className="flex items-start gap-2 text-xs text-[#343434]">
                    <CheckCircle2 className="w-4 h-4 text-[#2F8B62] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#171717]">{sub.title}:</strong> {sub.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-[#E8E4DC]">
              <button
                onClick={() => {
                  const sId = selectedService.id;
                  setSelectedService(null);
                  onRequestQuoteForService(sId);
                }}
                className="w-full sm:w-auto bg-[#F36B21] hover:bg-[#D95610] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>REQUEST THIS WORKFORCE</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setSelectedService(null)}
                className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-[#343434] font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
