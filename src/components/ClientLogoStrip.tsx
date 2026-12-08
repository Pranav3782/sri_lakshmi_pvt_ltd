import React from 'react';
import { CLIENT_BRANDS } from '../data/companyData';
import { Building2 } from 'lucide-react';
import { RevealSection } from './RevealSection';

export const ClientLogoStrip: React.FC = () => {
  return (
    <section className="bg-[#F7F5EF] border-b border-[#E8E4DC] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Prominent Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
              {CLIENT_BRANDS.length} ESTEEMED CLIENT PARTNERSHIPS
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#171717] tracking-tight leading-tight">
            TRUSTED BY INDIA&apos;S LEADING{' '}
            <span className="text-[#F36B21]">ENTERPRISES &amp; SUPPLY CHAIN LEADERS</span>
          </h2>
          <div className="w-12 h-1 bg-[#F36B21] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Spacious 3x4 Desktop, 2-col Tablet, 1-col Mobile Client Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {CLIENT_BRANDS.map((client, idx) => (
            <RevealSection key={client.id} delay={(idx % 3) * 70} className="h-full">
              <div className="h-full min-h-[120px] sm:min-h-[136px] bg-white rounded-xs p-6 sm:p-7 border border-[#E8E4DC] hover:border-[#F36B21] shadow-[0_4px_18px_rgba(23,23,23,0.04)] hover:shadow-[0_12px_30px_rgba(243,107,33,0.12)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center justify-center text-center group">
                <div className="w-9 h-9 rounded-xs bg-[#FFF0E5] text-[#F36B21] group-hover:bg-[#F36B21] group-hover:text-white transition-colors duration-200 flex items-center justify-center mb-3 shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#171717] group-hover:text-[#F36B21] transition-colors leading-snug tracking-tight">
                  {client.name}
                </h3>
                <span className="text-[11px] font-semibold text-[#777777] uppercase tracking-wider mt-1.5">
                  {client.category}
                </span>
              </div>
            </RevealSection>
          ))}
        </div>

      </div>
    </section>
  );
};
