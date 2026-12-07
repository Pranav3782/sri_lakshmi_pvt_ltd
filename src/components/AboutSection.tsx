import React from 'react';
import { Check, ArrowRight, ShieldCheck, Award, Eye, Compass } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SafeImage } from './SafeImage';

interface AboutProps {
  onLearnMore: () => void;
}

export const AboutSection: React.FC<AboutProps> = ({ onLearnMore }) => {
  return (
    <section id="about-us" className="bg-white py-16 sm:py-20 md:py-24 lg:py-28 border-b border-[#E8E4DC] overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-14 items-center">
          
          {/* Left Column (5 cols on md/lg) — Editorial 3-Image Collage */}
          <div className="md:col-span-5 relative">
            <div className="relative mx-auto max-w-[420px] md:max-w-none">
              
              {/* Image 1: Main vertical industrial worker */}
              <div className="w-[78%] rounded-xs overflow-hidden border-4 border-white shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
                <SafeImage
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
                  alt="Industrial engineers and safety supervisors collaborating"
                  category="manufacturing"
                  className="w-full h-[360px] sm:h-[420px] object-cover hover:scale-102 transition-transform duration-500"
                />
              </div>

              {/* Image 2: Secondary top-right warehouse/logistics employee */}
              <div className="absolute top-6 right-0 w-[48%] rounded-xs overflow-hidden border-4 border-white shadow-[0_12px_28px_rgba(0,0,0,0.15)] z-10">
                <SafeImage
                  src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80"
                  alt="Global supply chain and freight logistics operations"
                  category="warehouse"
                  className="w-full h-[200px] sm:h-[230px] object-cover hover:scale-102 transition-transform duration-500"
                />
              </div>

              {/* Image 3: Small bottom-right team/production photograph */}
              <div className="absolute bottom-2 right-4 w-[42%] rounded-xs overflow-hidden border-4 border-white shadow-[0_12px_28px_rgba(0,0,0,0.15)] z-10">
                <SafeImage
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80"
                  alt="Supervisory staffing management team"
                  category="general"
                  className="w-full h-[150px] sm:h-[170px] object-cover hover:scale-102 transition-transform duration-500"
                />
              </div>

              {/* Overlapping circular experience badge (inspired by Reference 1) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-4 border-[#F7F5EF] shadow-[0_8px_24px_rgba(243,107,33,0.25)] flex flex-col items-center justify-center text-center p-2">
                <span className="text-[10px] font-extrabold text-[#777777] uppercase tracking-tighter">WITH OVER</span>
                <span className="text-xl sm:text-2xl font-black text-[#F36B21] leading-none">10+</span>
                <span className="text-[9px] font-extrabold text-[#171717] uppercase tracking-wider">YEARS EXP.</span>
              </div>

            </div>
          </div>

          {/* Right Column (7 cols on md/lg) — Authentic Company Story from Screenshot 2 */}
          <div className="md:col-span-7 flex flex-col text-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
                ABOUT OUR COMPANY
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#171717] tracking-tight leading-tight mb-5">
              RELIABLE <span className="text-[#F36B21]">WORKFORCE SOLUTIONS</span> FOR YOUR BUSINESS
            </h2>

            {/* Core Paragraphs from Screenshot 2 */}
            <p className="text-sm sm:text-base text-[#343434] leading-relaxed mb-4">
              <strong className="text-[#171717]">SRI LAXMI ENTERPRISES Pvt Ltd</strong> is a premier corporate manpower and support services partner, specializing in warehousing, logistics, manufacturing production, housekeeping, loading/unloading, security, and administrative office operations. With a steadfast customer-centric model, we engineer tailored workforce solutions that boost operational productivity while ensuring strict legal compliance.
            </p>

            <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mb-6">
              We specialize in delivering contract workforce on a <strong>'CONTRACTUAL'</strong> basis—whether temporary, casual, seasonal, or need-based. From large-scale dispatch and cross-docking to assembly line operations and facility housekeeping, our active field supervisors are facilitated with mobile phones and motorbikes to provide immediate on-site problem resolution.
            </p>

            {/* Philosophy Highlight Banner */}
            <div className="bg-[#FFF0E5] border-l-4 border-[#F36B21] p-4 rounded-xs mb-6">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F36B21] block">
                ORGANIZATIONAL PHILOSOPHY
              </span>
              <p className="text-sm font-bold text-[#171717] italic">
                “We believe in the philosophy of &lsquo;Do What You Commit.&rsquo; We owe the total responsibility of workers engaged in your premises, adhering to all timely statutory legal compliance with zero botheration for your management.”
              </p>
            </div>

            {/* Bullet Points with Orange Checks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {[
                "100% Timely Statutory Legal Compliance (EPF & ESIC)",
                "Field Supervisors equipped with Mobile Phones & Bikes",
                "Total Worker Responsibility Assumed On-Premise",
                "Fully Computerized Central Office Infrastructure",
                "Contractual, Seasonal & Need-Based Manpower",
                "Zero Botheration Services at Very Nominal Cost",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#343434]">{item}</span>
                </div>
              ))}
            </div>

            {/* Button */}
            <div>
              <button
                onClick={onLearnMore}
                className="bg-[#F36B21] hover:bg-[#D95610] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-7 py-3 rounded-xs transition-all duration-150 inline-flex items-center gap-2 shadow-xs cursor-pointer hover:-translate-y-0.5"
              >
                <span>EXPLORE SERVICES</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Vision and Mission Cards (Preserved verbatim from Screenshot 2) */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-[#E8E4DC]">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21] block mb-1">
              FOUNDATIONAL PURPOSE
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#171717]">
              VISION AND MISSION
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vision Card */}
            <div className="bg-[#F7F5EF] p-8 rounded-xs border border-[#E8E4DC] hover:border-[#F36B21] transition-all duration-200 relative group shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xs bg-[#171717] text-[#F36B21] flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block">
                    WHERE WE ARE HEADED
                  </span>
                  <h4 className="text-lg font-extrabold text-[#171717] group-hover:text-[#F36B21] transition-colors">
                    Our Vision
                  </h4>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#343434] leading-relaxed">
                {COMPANY_INFO.vision}
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-[#F7F5EF] p-8 rounded-xs border border-[#E8E4DC] hover:border-[#F36B21] transition-all duration-200 relative group shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xs bg-[#F36B21] text-white flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block">
                    HOW WE DELIVER VALUE
                  </span>
                  <h4 className="text-lg font-extrabold text-[#171717] group-hover:text-[#F36B21] transition-colors">
                    Our Mission
                  </h4>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#343434] leading-relaxed">
                {COMPANY_INFO.mission}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
