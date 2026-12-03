import React from 'react';
import { ArrowRight, CheckCircle2, Play, Users, Award, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onExploreClick: () => void;
  onAboutClick: () => void;
}

export const HeroSection: React.FC<HeroProps> = ({ onExploreClick, onAboutClick }) => {
  return (
    <section id="home" className="relative bg-[#F7F5EF] bg-grid-pattern pt-6 sm:pt-10 md:pt-12 lg:pt-14 pb-24 sm:pb-28 md:pb-32 lg:pb-36 overflow-hidden border-b border-[#E8E4DC]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Row: Side-by-Side from md (768px) and above */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-10 items-center">
          
          {/* Left Column: Headline, Trust Badge, Description, Buttons, Metrics */}
          <div className="md:col-span-7 lg:col-span-6 flex flex-col justify-center text-left z-10 order-1">
            
            {/* Small Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-[#E8E4DC] px-3 sm:px-3.5 py-1.5 rounded-full w-fit mb-4 sm:mb-5 shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2F8B62] animate-pulse"></span>
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#171717]">
                100% STATUTORY COMPLIANCE GUARANTEE
              </span>
            </div>

            {/* Main Headline - Sitting Directly Beside the Image */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] xl:text-[50px] font-extrabold text-[#171717] tracking-tight leading-[1.1] mb-4 sm:mb-5 font-sans">
              SRI LAKSHMI ENTERPRISES{' '}
              <span className="text-[#F36B21] block">RELIABLE WORKFORCE</span>
              AND STAFFING SOLUTIONS.
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-xs sm:text-sm md:text-base text-[#343434] leading-relaxed mb-6 sm:mb-7 max-w-xl font-normal">
              Sri Lakshmi Enterprises delivers end-to-end contractual workforce management, housekeeping, loading & unloading, security services, warehousing personnel, and industrial support with zero botheration for enterprise leaders.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto bg-[#F36B21] hover:bg-[#D95610] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 sm:px-7 py-3 sm:py-3.5 rounded-xs transition-all duration-150 flex items-center justify-center gap-2.5 shadow-sm cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onAboutClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#171717] hover:text-[#F36B21] transition-colors py-2.5 sm:py-3 px-3 cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-full bg-white border border-[#E8E4DC] group-hover:border-[#F36B21] flex items-center justify-center text-[#171717] group-hover:text-[#F36B21] transition-colors shadow-xs">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                <span>ABOUT OUR COMPANY</span>
              </button>
            </div>

            {/* Quick Metrics Strip */}
            <div className="pt-4 sm:pt-6 border-t border-[#E8E4DC] grid grid-cols-3 gap-2 sm:gap-4">
              <div className="pr-1">
                <span className="block text-lg sm:text-xl md:text-2xl font-black text-[#171717]">10+</span>
                <span className="text-[10px] sm:text-[11px] uppercase font-bold text-[#777777] leading-tight block">Years Industry Expertise</span>
              </div>
              <div className="px-1 border-x border-[#E8E4DC]">
                <span className="block text-lg sm:text-xl md:text-2xl font-black text-[#171717]">20+</span>
                <span className="text-[10px] sm:text-[11px] uppercase font-bold text-[#777777] leading-tight block">Enterprise Client Partners</span>
              </div>
              <div className="pl-1">
                <span className="block text-lg sm:text-xl md:text-2xl font-black text-[#F36B21]">24/7</span>
                <span className="text-[10px] sm:text-[11px] uppercase font-bold text-[#777777] leading-tight block">Supervisor Mobility</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Imagery - Positioned Beside Headline & Information */}
          <div className="md:col-span-5 lg:col-span-6 relative order-2">
            <div className="relative mx-auto w-full max-w-[520px] md:max-w-none">
              
              {/* Main Editorial Image Frame */}
              <div className="relative z-10 overflow-hidden rounded-xs border-3 sm:border-4 border-white shadow-[0_16px_40px_rgba(23,23,23,0.12)]">
                <SafeImage
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
                  alt="Industrial workforce professional in warehouse facility"
                  category="general"
                  className="w-full h-[280px] sm:h-[380px] md:h-[440px] lg:h-[500px] object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                  loading="eager"
                />
                
                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none"></div>

                {/* Overlaid Bottom Title on image */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 text-white flex items-end justify-between gap-2">
                  <div className="bg-[#171717]/90 backdrop-blur-xs p-2.5 sm:p-3.5 rounded-xs border border-white/10 max-w-xs">
                    <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest text-[#F36B21] block">
                      ON-SITE DEDICATION
                    </span>
                    <p className="text-[11px] sm:text-xs font-semibold text-white leading-snug">
                      Field supervisors equipped with mobile bikes for instant on-premise coordination.
                    </p>
                  </div>

                  <div className="hidden sm:flex items-center gap-1.5 bg-[#F36B21] text-white px-2.5 py-1.5 rounded-xs text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shadow-sm shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Contractual</span>
                  </div>
                </div>
              </div>

              {/* Overlapping Orange Geometric Accent (contained within section) */}
              <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-14 h-14 sm:w-16 sm:h-16 bg-[#F36B21] rounded-xs -z-0"></div>
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-16 h-16 sm:w-20 sm:h-20 border-3 sm:border-4 border-[#F36B21]/30 rounded-xs -z-0"></div>

              {/* Floating Badge (reference 1 style badge) */}
              <div className="absolute -top-3 left-2 sm:-top-4 sm:-left-4 z-20 bg-white p-2.5 sm:p-3.5 rounded-xs shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-[#E8E4DC] flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xs bg-[#FFF0E5] flex items-center justify-center text-[#F36B21] shrink-0">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <span className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-widest text-[#777777] block">
                    CORE PROMISE
                  </span>
                  <span className="text-[10px] sm:text-xs font-extrabold text-[#171717] block leading-tight">
                    PEOPLE. PERFORMANCE. PROGRESS.
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
