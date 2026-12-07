import React from 'react';
import { Warehouse, Factory, Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { SPECIALIZATION_AREAS } from '../data/companyData';
import { SafeImage } from './SafeImage';
import { RevealSection } from './RevealSection';

interface SpecializationProps {
  onSelectArea: (title: string) => void;
}

export const SpecializationSection: React.FC<SpecializationProps> = ({ onSelectArea }) => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'warehousing-logistics':
        return <Warehouse className="w-5 h-5" />;
      case 'production-staffing':
        return <Factory className="w-5 h-5" />;
      case 'facility-security':
        return <Shield className="w-5 h-5" />;
      default:
        return <Warehouse className="w-5 h-5" />;
    }
  };

  return (
    <section id="specialization" className="bg-[#F7F5EF] py-20 sm:py-24 lg:py-28 border-b border-[#E8E4DC]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
              CORE COMPETENCIES
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#171717] tracking-tight leading-tight">
            KEY AREAS OF <span className="text-[#F36B21]">SPECIALIZATION</span>
          </h2>
          <div className="w-12 h-1 bg-[#F36B21] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 3 Large Specialization Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SPECIALIZATION_AREAS.map((area, index) => (
            <RevealSection key={area.id} delay={index * 100} className="h-full">
              <div
                className="h-full bg-white rounded-xs border border-[#E8E4DC] hover:border-[#F36B21] shadow-[0_4px_20px_rgba(25,25,25,0.04)] hover:shadow-[0_12px_32px_rgba(243,107,33,0.12)] transition-all duration-200 overflow-hidden flex flex-col justify-between group"
              >
              <div>
                {/* Image Header with tag */}
                <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                  <SafeImage
                    src={area.imageUrl}
                    alt={area.title}
                    category="warehouse"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-white/95 text-[#171717] text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-xs flex items-center gap-1.5 shadow-xs">
                    <span className="text-[#F36B21]">{getIcon(area.id)}</span>
                    <span>{area.tag}</span>
                  </div>

                  {/* Overlaid Title on Image bottom */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-extrabold text-white leading-tight">
                      {area.title}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mb-6">
                    {area.description}
                  </p>

                  {/* Operational Bullet Points */}
                  <div className="space-y-2.5 pt-4 border-t border-[#F7F5EF]">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block">
                      Core Operations Covered
                    </span>
                    {area.bulletPoints.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2 text-xs text-[#343434]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F36B21] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onSelectArea(area.title)}
                  className="w-full bg-[#F7F5EF] hover:bg-[#F36B21] hover:text-white text-[#171717] text-xs font-bold uppercase tracking-wider py-3 rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer border border-[#E8E4DC] hover:border-[#F36B21]"
                >
                  <span>REQUEST SPECIALIZED MANPOWER</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              </div>
            </RevealSection>
          ))}
        </div>

      </div>
    </section>
  );
};
