import React from 'react';
import { Globe, Layers, Cpu, Building2, TrendingUp } from 'lucide-react';
import { SCALE_UP_STRATEGY_ITEMS } from '../data/companyData';
import { RevealSection } from './RevealSection';

export const StrategySection: React.FC = () => {
  const getStrategyIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      case 'Building2':
        return <Building2 className="w-5 h-5" />;
      default:
        return <TrendingUp className="w-5 h-5" />;
    }
  };

  return (
    <section id="strategy" className="bg-[#171717] bg-dark-grid py-20 sm:py-24 lg:py-28 text-white border-b border-white/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21]">
              STRATEGIC ROADMAP
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-white font-sans">
            SCALING YOUR WORKFORCE.{' '}
            <span className="text-[#F36B21] block sm:inline">STRENGTHENING YOUR BUSINESS.</span>
          </h2>
          <div className="w-12 h-1 bg-[#F36B21] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 2x2 Grid of White Cards with Orange Top Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {SCALE_UP_STRATEGY_ITEMS.map((pillar, index) => (
            <RevealSection key={pillar.id} delay={index * 90} className="h-full">
              <div
                className="h-full bg-white text-[#171717] p-7 sm:p-8 rounded-xs border-t-4 border-t-[#F36B21] border-x border-b border-[#E8E4DC] shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:-translate-y-1 transition-all duration-200 group flex flex-col justify-between"
              >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xs bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center group-hover:bg-[#F36B21] group-hover:text-white transition-colors duration-200">
                    {getStrategyIcon(pillar.iconName)}
                  </div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
                    0{index + 1} // STRATEGY
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-[#171717] mb-2.5 group-hover:text-[#F36B21] transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F7F5EF] flex items-center justify-between text-[11px] font-bold text-[#777777]">
                <span>SRI LAXMI ENTERPRISES Pvt Ltd Strategic Pillar</span>
                <span className="text-[#F36B21] font-extrabold">Active</span>
              </div>
              </div>
            </RevealSection>
          ))}
        </div>

      </div>
    </section>
  );
};
