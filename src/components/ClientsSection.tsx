import React, { useState } from 'react';
import { CLIENT_BRANDS } from '../data/companyData';
import { ClientLogoBadge } from './ClientLogos';
import { ShieldCheck, Building } from 'lucide-react';
import { RevealSection } from './RevealSection';

export const ClientsSection: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const filteredBrands = CLIENT_BRANDS.filter(brand => {
    if (filter === 'all') return true;
    if (filter === 'logistics') return brand.category.toLowerCase().includes('logistics') || brand.category.toLowerCase().includes('supply');
    if (filter === 'fmcg') return brand.category.toLowerCase().includes('fmcg') || brand.category.toLowerCase().includes('food') || brand.category.toLowerCase().includes('beverage');
    if (filter === 'industrial') return brand.category.toLowerCase().includes('industrial') || brand.category.toLowerCase().includes('automotive') || brand.category.toLowerCase().includes('energy');
    return true;
  });

  return (
    <section id="clients" className="bg-white py-20 sm:py-24 lg:py-28 border-b border-[#E8E4DC]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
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
            Building lasting partnerships through reliable, compliant workforce and business support solutions across India's premier industrial and logistics operations.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Clients (22)' },
            { id: 'logistics', label: 'Warehousing & 3PL Logistics' },
            { id: 'fmcg', label: 'FMCG, Food & Retail' },
            { id: 'industrial', label: 'Industrial & Manufacturing' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id)}
              className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xs transition-colors cursor-pointer border ${
                filter === item.id
                  ? 'bg-[#171717] text-white border-[#171717]'
                  : 'bg-[#F7F5EF] text-[#555555] border-[#E8E4DC] hover:border-[#F36B21] hover:text-[#171717]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* 22-Client Balanced Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {filteredBrands.map((client, idx) => (
            <RevealSection key={client.id} delay={(idx % 5) * 60}>
              <div
                className="group bg-[#F7F5EF] hover:bg-white rounded-xs p-5 sm:p-6 border border-[#E8E4DC] hover:border-[#F36B21] transition-all duration-200 flex flex-col items-center justify-center text-center shadow-xs hover:shadow-[0_8px_24px_rgba(243,107,33,0.12)] min-h-[110px]"
              >
                <div className="transition-transform duration-200 group-hover:scale-105 flex items-center justify-center mb-2">
                  <ClientLogoBadge id={client.id} className="h-8 max-w-[130px]" />
                </div>

                <span className="text-[10px] font-semibold text-[#777777] uppercase tracking-wider block opacity-0 group-hover:opacity-100 transition-opacity duration-150 line-clamp-1">
                  {client.category}
                </span>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* Bottom Trust Note */}
        <div className="mt-12 p-6 bg-[#F7F5EF] border border-[#E8E4DC] rounded-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs sm:text-sm font-bold text-[#171717] block">
                Total Employer Indemnity & Transparent SLA Frameworks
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
