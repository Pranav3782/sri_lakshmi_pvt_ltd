import React from 'react';
import { CLIENT_BRANDS } from '../data/companyData';
import { ShieldCheck, Building } from 'lucide-react';
import { RevealSection } from './RevealSection';

export const ClientsSection: React.FC = () => {
  return (
    <section id="clients" className="bg-[#F7F5EF] py-20 sm:py-24 lg:py-28 border-b border-[#E8E4DC]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
              TRUSTED PARTNERS
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#171717] tracking-tight leading-tight">
            OUR ESTEEMED <span className="text-[#F36B21]">CLIENTS</span>
          </h2>
          <div className="w-12 h-1 bg-[#F36B21] mx-auto mt-4 rounded-full"></div>
          <p className="text-xs sm:text-sm text-[#555555] mt-4 font-normal leading-relaxed">
            Trusted partnerships built on reliability, commitment, and quality service.
          </p>
        </div>

        {/* 12-Client Grid: 4x3 Desktop, 3-col Tablet, 2-col Mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {CLIENT_BRANDS.map((client, idx) => (
            <RevealSection key={client.id} delay={(idx % 4) * 60} className="h-full">
              <div className="h-full min-h-[112px] sm:min-h-[124px] bg-white rounded-xs p-4 sm:p-6 border border-[#E8E4DC] hover:border-[#F36B21] shadow-xs hover:shadow-[0_10px_28px_rgba(243,107,33,0.12)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center justify-center text-center group">
                <span className="w-8 h-0.5 bg-[#E8E4DC] group-hover:bg-[#F36B21] group-hover:w-12 transition-all duration-200 rounded-full mb-3"></span>
                <h3 className="text-xs sm:text-sm md:text-[15px] font-extrabold text-[#171717] group-hover:text-[#F36B21] transition-colors leading-snug tracking-tight">
                  {client.name}
                </h3>
                <span className="text-[10px] font-semibold text-[#777777] uppercase tracking-wider mt-1.5 line-clamp-1">
                  {client.category}
                </span>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* Bottom Trust Note */}
        <div className="mt-12 p-6 bg-white border border-[#E8E4DC] rounded-xs flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs sm:text-sm font-bold text-[#171717] block">
                Total Employer Indemnity &amp; Transparent SLA Frameworks
              </span>
              <span className="text-xs text-[#777777]">
                We maintain active compliance audits, EPF/ESIC rosters, and timely wage disbursement across all client sites.
              </span>
            </div>
          </div>

          <div className="text-xs font-bold text-[#F36B21] uppercase tracking-wider shrink-0 flex items-center gap-1.5">
            <Building className="w-4 h-4" />
            <span>Pan-India Presence</span>
          </div>
        </div>

      </div>
    </section>
  );
};
