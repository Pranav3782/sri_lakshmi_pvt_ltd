import React from 'react';
import { ClientLogoBadge } from './ClientLogos';

export const ClientLogoStrip: React.FC = () => {
  // Key prominent brands for the horizontal divider strip
  const stripBrands = [
    { id: 'bajaj', name: 'Bajaj' },
    { id: 'dhl', name: 'DHL' },
    { id: 'reliance', name: 'Reliance' },
    { id: 'flipkart', name: 'Flipkart' },
    { id: 'coca-cola', name: 'Coca-Cola' },
    { id: 'godrej', name: 'Godrej' },
  ];

  return (
    <div className="bg-[#F7F5EF] border-b border-[#E8E4DC] py-6 sm:py-8 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-3 text-center sm:text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777]">
            TRUSTED BY INDIA'S LEADING ENTERPRISES & SUPPLY CHAIN LEADERS
          </span>
          <span className="hidden sm:inline-block text-[10px] font-bold text-[#F36B21] uppercase tracking-wider">
            20+ Client Partnerships
          </span>
        </div>

        {/* 6-Cell Desktop Brand Band (inspired by Reference 1) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#E8E4DC] bg-white border border-[#E8E4DC] rounded-xs shadow-xs">
          {stripBrands.map((brand) => (
            <div
              key={brand.id}
              className="h-20 flex items-center justify-center p-4 hover:bg-[#FFF0E5]/40 transition-colors duration-150 group"
              title={brand.name}
            >
              <div className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200 transform group-hover:scale-105">
                <ClientLogoBadge id={brand.id} className="h-7 max-w-[120px]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
