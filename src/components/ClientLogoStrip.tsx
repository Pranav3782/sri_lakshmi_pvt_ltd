import React from 'react';
import { CLIENT_BRANDS } from '../data/companyData';

export const ClientLogoStrip: React.FC = () => {
  const stripClients = CLIENT_BRANDS.slice(0, 6);

  return (
    <div className="bg-[#F7F5EF] border-b border-[#E8E4DC] py-6 sm:py-8 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-3 text-center sm:text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777]">
            TRUSTED BY INDIA&apos;S LEADING ENTERPRISES &amp; SUPPLY CHAIN LEADERS
          </span>
          <span className="hidden sm:inline-block text-[10px] font-bold text-[#F36B21] uppercase tracking-wider">
            {CLIENT_BRANDS.length} Esteemed Partners
          </span>
        </div>

        {/* 6-Cell Desktop Brand Band */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#E8E4DC] bg-white border border-[#E8E4DC] rounded-xs shadow-xs">
          {stripClients.map((brand) => (
            <div
              key={brand.id}
              className="h-20 flex items-center justify-center p-3 sm:p-4 hover:bg-[#FFF0E5]/40 transition-colors duration-150 group text-center"
              title={brand.name}
            >
              <span className="text-[11px] sm:text-xs font-extrabold text-[#171717] group-hover:text-[#F36B21] transition-colors leading-tight line-clamp-2">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
