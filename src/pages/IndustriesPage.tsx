import React, { useState } from 'react';
import { INDUSTRIES_SERVED, IndustryItem } from '../data/companyData';
import { ArrowRight, CheckCircle2, ShieldCheck, ChevronRight, Building2, Factory, Warehouse, HeartPulse, Building, Hotel, ShoppingBag, HardHat, GraduationCap } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { RevealSection } from '../components/RevealSection';

interface IndustriesPageProps {
  onOpenEnquiry: (industryName?: string) => void;
  onNavigateContact: () => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({
  onOpenEnquiry,
  onNavigateContact
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem | null>(null);

  const getIndustryIcon = (id: string) => {
    switch (id) {
      case 'manufacturing-industrial':
        return <Factory className="w-5 h-5 text-[#F36B21]" />;
      case 'warehousing-logistics':
        return <Warehouse className="w-5 h-5 text-[#F36B21]" />;
      case 'hospitals-healthcare':
        return <HeartPulse className="w-5 h-5 text-[#F36B21]" />;
      case 'corporate-offices':
        return <Building className="w-5 h-5 text-[#F36B21]" />;
      case 'hotels-hospitality':
        return <Hotel className="w-5 h-5 text-[#F36B21]" />;
      case 'shopping-malls-retail':
        return <ShoppingBag className="w-5 h-5 text-[#F36B21]" />;
      case 'construction-companies':
        return <HardHat className="w-5 h-5 text-[#F36B21]" />;
      case 'educational-institutions':
        return <GraduationCap className="w-5 h-5 text-[#F36B21]" />;
      default:
        return <Building2 className="w-5 h-5 text-[#F36B21]" />;
    }
  };

  return (
    <div className="bg-[#F7F5EF] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#171717] bg-dark-grid text-white py-16 sm:py-20 lg:py-24 border-b border-white/10 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
            <span className="hover:text-white cursor-pointer" onClick={() => window.location.hash = '#/'}>Home</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#F36B21]" />
            <span className="text-[#F36B21] font-semibold">Industries We Serve</span>
          </div>

          <RevealSection direction="up" delay={40}>
            <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#F36B21]/20 border border-[#F36B21]/40 px-3 py-1 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21]">
                SECTOR-SPECIFIC WORKFORCE EXCELLENCE
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5 text-white font-sans">
              INDUSTRIES <span className="text-[#F36B21]">WE SERVE</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal mb-8 max-w-2xl">
              From high-throughput warehouse logistics and 24/7 manufacturing plants to sterile healthcare facilities and premium corporate offices, SRI LAXMI ENTERPRISES SERVICE delivers custom-tailored, compliance-backed manpower across India's key industrial sectors.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenEnquiry()}
                className="bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xs transition-all flex items-center gap-2 shadow-sm cursor-pointer hover:-translate-y-0.5"
              >
                <span>REQUEST INDUSTRY MANPOWER</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <ShieldCheck className="w-4 h-4 text-[#2F8B62]" />
                <span>Pan-India Regulatory & Safety Alignment</span>
              </div>
            </div>
            </div>
          </RevealSection>
        </div>

        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F36B21]/10 rounded-full blur-3xl -z-0 pointer-events-none"></div>
      </section>

      {/* 2. Industries 8-Card Grid */}
      <section className="py-16 sm:py-20 lg:py-24 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21] block mb-2">
            CROSS-INDUSTRY DOMAIN EXPERTISE
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#171717] tracking-tight">
            Comprehensive Staffing & Facility Operations
          </h2>
          <div className="w-12 h-1 bg-[#F36B21] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES_SERVED.map((ind, index) => (
            <RevealSection key={ind.id} delay={(index % 4) * 75} className="h-full">
              <div
                className="h-full bg-white rounded-xs border border-[#E8E4DC] hover:border-[#F36B21] shadow-[0_4px_20px_rgba(25,25,25,0.04)] hover:shadow-[0_12px_32px_rgba(243,107,33,0.12)] transition-all duration-200 overflow-hidden flex flex-col justify-between group"
              >
              <div>
                {/* Image Header with Index */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                  <SafeImage
                    src={ind.imageUrl}
                    alt={ind.name}
                    category="warehouse"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
                  
                  {/* Icon badge */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs p-2 rounded-xs border border-white/20 shadow-xs">
                    {getIndustryIcon(ind.id)}
                  </div>

                  {/* Number pill */}
                  <div className="absolute top-3 right-3 text-white/90 text-[10px] font-black bg-black/40 px-2 py-0.5 rounded-xs">
                    0{index + 1}
                  </div>

                  {/* Title on image */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="text-base font-extrabold leading-tight text-white line-clamp-2">
                      {ind.name}
                    </h3>
                  </div>
                </div>

                {/* Content body */}
                <div className="p-5">
                  <p className="text-xs text-[#555555] leading-relaxed mb-4 line-clamp-3">
                    {ind.description}
                  </p>

                  {/* Roles Supplied */}
                  <div className="space-y-1.5 pt-3 border-t border-[#F7F5EF]">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#777777] block">
                      Common Roles Deployed:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ind.rolesSupplied.slice(0, 4).map((role, rIdx) => (
                        <span
                          key={rIdx}
                          className="bg-[#F7F5EF] text-[#343434] text-[10px] font-semibold px-2 py-0.5 rounded-xs border border-[#E8E4DC]/60"
                        >
                          {role}
                        </span>
                      ))}
                      {ind.rolesSupplied.length > 4 && (
                        <span className="text-[10px] text-[#777777] font-semibold px-1 py-0.5">
                          +{ind.rolesSupplied.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="p-5 pt-0 border-t border-[#F7F5EF] mt-2">
                <button
                  onClick={() => onOpenEnquiry(ind.name)}
                  className="w-full bg-[#171717] group-hover:bg-[#F36B21] text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>REQUEST WORKFORCE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* 3. Assurance Strip */}
        <div className="mt-16 bg-white p-8 sm:p-10 rounded-xs border border-[#E8E4DC] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xs bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center shrink-0 border border-[#F36B21]/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-extrabold text-[#171717] mb-1">
                Zero Botheration & Total On-Site Employer Responsibility
              </h4>
              <p className="text-xs sm:text-sm text-[#555555] max-w-xl">
                SRI LAXMI ENTERPRISES SERVICE assumes complete statutory legal compliance for all deployed personnel, including monthly EPF/ESIC rosters, minimum wages audits, and mobile field supervisor oversight.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={() => onOpenEnquiry()}
              className="w-full md:w-auto bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xs transition-colors cursor-pointer shadow-xs"
            >
              DISCUSS INDUSTRY SLA
            </button>
          </div>
        </div>

      </section>
    </div>
  );
};
