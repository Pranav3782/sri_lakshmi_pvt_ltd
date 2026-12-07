import React from 'react';
import { Users, Target, ShieldCheck, Handshake } from 'lucide-react';
import { WHY_CHOOSE_US_ITEMS } from '../data/companyData';
import { RevealSection } from './RevealSection';

export const FeatureSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'Target':
        return <Target className="w-6 h-6" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      case 'Handshake':
        return <Handshake className="w-6 h-6" />;
      default:
        return <ShieldCheck className="w-6 h-6" />;
    }
  };

  return (
    <section id="why-choose-us" className="bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E8E4DC]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
              REASONS TO CHOOSE US
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#171717] tracking-tight leading-tight">
            UNWAVERING COMMITMENT <br className="hidden sm:inline" />
            TO <span className="text-[#F36B21]">EXCELLENCE.</span>
          </h2>
          <div className="w-12 h-1 bg-[#F36B21] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US_ITEMS.map((item, index) => (
            <RevealSection key={item.id} delay={index * 90} className="h-full">
              <div
                className="h-full group relative bg-[#F7F5EF] hover:bg-white p-7 rounded-xs border border-[#E8E4DC] hover:border-[#F36B21] transition-all duration-200 shadow-[0_4px_18px_rgba(25,25,25,0.03)] hover:shadow-[0_10px_30px_rgba(243,107,33,0.12)] flex flex-col justify-between"
              >
              <div>
                {/* Icon Wrapper */}
                <div className="w-13 h-13 rounded-xs bg-white group-hover:bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center mb-6 border border-[#E8E4DC] group-hover:border-[#F36B21]/30 transition-colors duration-200">
                  {getIcon(item.iconName)}
                </div>

                {/* Card Title */}
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#171717] mb-3 group-hover:text-[#F36B21] transition-colors">
                  {item.title}
                </h3>

                {/* Card Description */}
                <p className="text-xs sm:text-sm text-[#343434] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom Subtle Indicator */}
              <div className="mt-6 pt-4 border-t border-[#E8E4DC]/60 flex items-center justify-between text-[11px] font-bold text-[#777777]">
                <span>Pillar 0{index + 1}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8E4DC] group-hover:bg-[#F36B21] transition-colors"></span>
              </div>
              </div>
            </RevealSection>
          ))}
        </div>

      </div>
    </section>
  );
};
