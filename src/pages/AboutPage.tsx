import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Check, ArrowRight, ShieldCheck, Award, Eye, Compass, Phone, ChevronRight, Users, Bike, Cpu, Scale } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { RevealSection } from '../components/RevealSection';

interface AboutPageProps {
  onOpenEnquiry: () => void;
  onNavigateContact: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenEnquiry, onNavigateContact }) => {
  return (
    <div className="bg-[#F7F5EF] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#171717] bg-dark-grid text-white py-16 sm:py-20 lg:py-24 border-b border-white/10 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
            <span className="hover:text-white cursor-pointer" onClick={() => window.location.hash = '#/'}>Home</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#F36B21]" />
            <span className="text-[#F36B21] font-semibold">About Us</span>
          </div>

          <RevealSection direction="up" delay={40}>
            <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#F36B21]/20 border border-[#F36B21]/40 px-3 py-1 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21]">
                ABOUT OUR COMPANY
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5 text-white font-sans">
              RELIABLE <span className="text-[#F36B21]">WORKFORCE SOLUTIONS</span> FOR YOUR ENTERPRISE
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal mb-8 max-w-2xl">
              SRI LAXMI ENTERPRISES Pvt Ltd delivers contractual staffing, facility housekeeping, loading/unloading operations, and industrial support services backed by 100% legal compliance and active on-site supervisory mobility.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenEnquiry}
                className="bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xs transition-all flex items-center gap-2 shadow-sm cursor-pointer hover:-translate-y-0.5"
              >
                <span>CONNECT WITH US</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 2. Main Narrative & Core Facts */}
      <section className="py-16 sm:py-20 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Collage */}
          <div className="lg:col-span-5 relative">
            <RevealSection direction="right">
              <div className="relative mx-auto max-w-[420px] lg:max-w-none">
              <div className="w-[82%] rounded-xs overflow-hidden border-4 border-white shadow-xl">
                <SafeImage
                  src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=800&q=80"
                  alt="Corporate operations leadership"
                  category="manufacturing"
                  className="w-full h-[280px] sm:h-[380px] object-cover"
                />
              </div>

              <div className="absolute top-8 right-0 w-[50%] rounded-xs overflow-hidden border-4 border-white shadow-xl z-10">
                <SafeImage
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80"
                  alt="Enterprise workforce planning team"
                  category="warehouse"
                  className="w-full h-[170px] sm:h-[220px] object-cover"
                />
              </div>

              <div className="absolute -bottom-4 left-6 z-20 bg-white p-4 rounded-xs border border-[#E8E4DC] shadow-lg flex items-center gap-3">
                <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center font-black text-lg">
                  10+
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block">EXPERIENCE</span>
                  <span className="text-xs font-bold text-[#171717]">Decade of Operational Trust</span>
                </div>
              </div>
            </div>
            </RevealSection>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-7 space-y-4">
            <RevealSection direction="left" delay={100}>
              <div className="space-y-4">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21] block">
              OUR JOURNEY & CAPABILITIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171717]">
              Pioneering Compliant Contract Staffing & Facility Management
            </h2>

            {COMPANY_INFO.aboutParagraphs.map((para, idx) => (
              <p key={idx} className="text-sm text-[#444444] leading-relaxed">
                {para}
              </p>
            ))}

            <div className="bg-[#FFF0E5] border-l-4 border-[#F36B21] p-4 rounded-xs mt-4">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F36B21] block mb-1">
                OUR UNCOMPROMISING PHILOSOPHY
              </span>
              <p className="text-sm font-bold text-[#171717] italic">
                “We believe in the philosophy of &lsquo;Do What You Commit.&rsquo; We owe the total responsibility of workers engaged in your premises, adhering to all timely statutory legal compliance with zero botheration for your management.”
              </p>
            </div>
              </div>
            </RevealSection>
          </div>
        </div>

        {/* 3. 4 Strategic Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <RevealSection delay={0} className="h-full">
            <div className="h-full bg-white p-6 rounded-xs border border-[#E8E4DC] shadow-xs">
              <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center mb-4">
                <Scale className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#171717] mb-2 uppercase">100% Statutory Compliance</h4>
              <p className="text-xs text-[#666666] leading-relaxed">
                Timely EPF, ESIC, Professional Tax, Minimum Wages deposition, and monthly compliance audit dossiers.
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={85} className="h-full">
            <div className="h-full bg-white p-6 rounded-xs border border-[#E8E4DC] shadow-xs">
              <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center mb-4">
                <Bike className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#171717] mb-2 uppercase">Mobile Field Supervisors</h4>
              <p className="text-xs text-[#666666] leading-relaxed">
                Supervisors facilitated with mobile phones and bikes for rapid on-site transit and instantaneous resolution.
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={170} className="h-full">
            <div className="h-full bg-white p-6 rounded-xs border border-[#E8E4DC] shadow-xs">
              <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#171717] mb-2 uppercase">Computerized Infrastructure</h4>
              <p className="text-xs text-[#666666] leading-relaxed">
                Automated muster roll tracking, biometric logs, and real-time muster reconciliation with corporate clients.
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={255} className="h-full">
            <div className="h-full bg-white p-6 rounded-xs border border-[#E8E4DC] shadow-xs">
              <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#171717] mb-2 uppercase">Zero Client Botheration</h4>
              <p className="text-xs text-[#666666] leading-relaxed">
                We assume the total on-premise operational liability, ensuring zero labor friction or management hassle.
              </p>
            </div>
          </RevealSection>
        </div>

        {/* 4. Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <RevealSection delay={0} className="h-full">
            <div className="h-full bg-white p-8 rounded-xs border border-[#E8E4DC] shadow-xs hover:border-[#F36B21] transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xs bg-[#171717] text-[#F36B21] flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block">WHERE WE ARE HEADED</span>
                  <h3 className="text-xl font-extrabold text-[#171717]">Our Vision</h3>
                </div>
              </div>
              <p className="text-sm text-[#444444] leading-relaxed">
                {COMPANY_INFO.vision}
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={100} className="h-full">
            <div className="h-full bg-white p-8 rounded-xs border border-[#E8E4DC] shadow-xs hover:border-[#F36B21] transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xs bg-[#F36B21] text-white flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block">HOW WE DELIVER VALUE</span>
                  <h3 className="text-xl font-extrabold text-[#171717]">Our Mission</h3>
                </div>
              </div>
              <p className="text-sm text-[#444444] leading-relaxed">
                {COMPANY_INFO.mission}
              </p>
            </div>
          </RevealSection>
        </div>

        {/* 5. Bottom Call to Action */}
        <RevealSection>
          <div className="bg-[#171717] text-white p-8 sm:p-10 rounded-xs border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F36B21] block mb-1">
              ESTABLISH YOUR OUTSOURCING PARTNERSHIP
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
              Speak with SRI LAXMI ENTERPRISES Pvt Ltd Leadership
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              Experience the difference of zero botheration workforce management at nominal, transparent commercial terms.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenEnquiry}
              className="bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xs transition-colors cursor-pointer shadow-md"
            >
              REQUEST CONSULTATION
            </button>
          </div>
          </div>
        </RevealSection>

      </section>
    </div>
  );
};
