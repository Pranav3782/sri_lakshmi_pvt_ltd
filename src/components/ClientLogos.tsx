import React from 'react';

interface LogoProps {
  id: string;
  className?: string;
}

export const ClientLogoBadge: React.FC<LogoProps> = ({ id, className = "h-8 w-auto max-w-[140px]" }) => {
  switch (id) {
    case 'bajaj':
      return (
        <div className={`flex items-center gap-2 ${className}`}>
          <svg viewBox="0 0 40 40" className="h-7 w-7 text-[#005CAB] shrink-0" fill="currentColor">
            <path d="M20 4L4 12V28L20 36L36 28V12L20 4Z" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M14 18L20 14L26 18V24L20 28L14 24V18Z" fill="currentColor" />
          </svg>
          <span className="font-extrabold tracking-widest text-[#005CAB] text-base font-sans">BAJAJ</span>
        </div>
      );

    case 'vip':
      return (
        <div className={`flex items-center justify-center bg-[#D6001C] px-3.5 py-1.5 rounded-xs ${className}`}>
          <span className="font-black italic tracking-wider text-white text-base font-sans">VIP</span>
        </div>
      );

    case 'dhl':
      return (
        <div className={`flex items-center justify-center bg-[#FFCC00] px-3 py-1 rounded-xs border border-[#e6b800] ${className}`}>
          <span className="font-black italic tracking-tighter text-[#D40511] text-lg font-sans">DHL</span>
        </div>
      );

    case 'neemans':
      return (
        <div className={`flex items-center gap-1.5 ${className}`}>
          <svg viewBox="0 0 30 30" className="h-6 w-6 text-[#111111]" fill="currentColor">
            <path d="M5 25C5 15 15 5 25 5C25 15 15 25 5 25Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="15" cy="15" r="4" fill="currentColor" />
          </svg>
          <span className="font-serif font-bold tracking-widest text-[#111111] text-sm">NEEMAN'S</span>
        </div>
      );

    case 'prozo':
      return (
        <div className={`flex items-center gap-1.5 ${className}`}>
          <div className="w-5 h-5 rounded-sm bg-gradient-to-tr from-[#7928CA] to-[#FF0080] flex items-center justify-center text-white font-bold text-xs">P</div>
          <span className="font-bold tracking-wide text-[#7928CA] text-base">prozo</span>
        </div>
      );

    case 'reliance':
      return (
        <div className={`flex flex-col items-center justify-center leading-none ${className}`}>
          <span className="font-black tracking-tight text-[#0A2540] text-sm font-sans">Reliance</span>
          <span className="text-[8px] uppercase tracking-wider text-[#777777] font-semibold mt-0.5">Industries Limited</span>
        </div>
      );

    case 'vodafone':
      return (
        <div className={`flex items-center gap-1.5 ${className}`}>
          <div className="w-6 h-6 rounded-full bg-[#E60000] flex items-center justify-center text-white font-black text-sm leading-none">
            "
          </div>
          <span className="font-bold text-[#E60000] text-base tracking-tight lowercase">vodafone</span>
        </div>
      );

    case 'itc':
      return (
        <div className={`flex items-center gap-1.5 border border-[#1B365D]/30 px-2.5 py-1 rounded-xs ${className}`}>
          <div className="w-5 h-5 border-2 border-[#1B365D] rotate-45 flex items-center justify-center">
            <div className="w-2 h-2 bg-[#1B365D]"></div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-[#1B365D] text-xs tracking-wider">ITC</span>
            <span className="text-[7px] font-bold text-[#555555]">Limited</span>
          </div>
        </div>
      );

    case 'pepsico':
      return (
        <div className={`flex items-center gap-2 ${className}`}>
          <div className="w-6 h-6 rounded-full overflow-hidden border border-[#004B93]/20 flex flex-col">
            <div className="h-1/2 bg-[#C91A25]"></div>
            <div className="h-1/2 bg-[#004B93]"></div>
          </div>
          <span className="font-black tracking-wider text-[#004B93] text-sm">PEPSICO</span>
        </div>
      );

    case 'mahindra-logistics':
      return (
        <div className={`flex flex-col items-center justify-center bg-[#CC0000] text-white px-3 py-1 rounded-xs ${className}`}>
          <span className="font-bold text-xs tracking-tight">mahindra</span>
          <span className="text-[7px] uppercase tracking-widest font-semibold opacity-90">LOGISTICS</span>
        </div>
      );

    case 'coca-cola':
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <span className="font-serif italic font-extrabold text-[#F40009] text-xl tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
            Coca-Cola
          </span>
        </div>
      );

    case 'flipkart':
      return (
        <div className={`flex items-center gap-1.5 ${className}`}>
          <span className="font-black italic text-[#2874F0] text-base">Flipkart</span>
          <div className="w-5 h-5 bg-[#FFE11B] rounded-xs flex items-center justify-center text-[#2874F0] font-black text-xs shadow-xs">
            f
          </div>
        </div>
      );

    case 'indianoil':
      return (
        <div className={`flex items-center gap-1.5 ${className}`}>
          <div className="w-6 h-6 rounded-full border-2 border-[#F26522] flex items-center justify-center p-0.5">
            <div className="w-full h-1 bg-[#002244] rounded-full"></div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[8px] text-[#F26522] font-bold">इंडियनऑयल</span>
            <span className="text-xs font-black text-[#002244]">IndianOil</span>
          </div>
        </div>
      );

    case 'unicon':
      return (
        <div className={`flex items-center gap-1.5 ${className}`}>
          <div className="w-5 h-5 rounded-full border-2 border-[#006699] flex items-center justify-center">
            <span className="text-[#00A896] text-[10px] font-bold">▶</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black tracking-wider text-[#006699] text-xs">UNICON</span>
            <span className="text-[6px] tracking-widest text-[#666666] font-semibold">LOGISTICS</span>
          </div>
        </div>
      );

    case 'godrej':
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <span className="font-serif italic font-extrabold text-[#7B2382] text-xl tracking-tight">
            Godrej
          </span>
        </div>
      );

    case 'kdl':
      return (
        <div className={`flex items-center gap-1 border-b-2 border-[#003366] pb-0.5 ${className}`}>
          <span className="font-black text-[#003366] text-base tracking-tighter">KDL</span>
          <span className="text-[8px] uppercase tracking-wider text-[#006699] font-bold">Logistics</span>
        </div>
      );

    case 'united-breweries':
      return (
        <div className={`flex items-center gap-1.5 ${className}`}>
          <div className="w-5 h-5 rounded-full bg-[#171717] text-white flex items-center justify-center text-[9px] font-black">
            UB
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-[#171717] text-[10px] tracking-wider uppercase">United</span>
            <span className="text-[7px] text-[#666666] font-semibold tracking-wide">Breweries Limited</span>
          </div>
        </div>
      );

    case 'godrej-jersey':
      return (
        <div className={`flex items-center gap-1.5 ${className}`}>
          <span className="font-serif italic font-bold text-[#7B2382] text-xs">Godrej</span>
          <div className="bg-[#D8232A] text-white font-black text-xs px-2 py-0.5 rounded-full">
            Jersey
          </div>
        </div>
      );

    case 'glovis':
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <span className="font-black tracking-widest text-[#002B49] text-base font-sans">GLOVIS</span>
        </div>
      );

    case 'mars':
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <span className="font-black tracking-wider text-[#002366] text-lg font-sans">MARS</span>
        </div>
      );

    case 'surya-foam':
      return (
        <div className={`flex items-center gap-1.5 ${className}`}>
          <div className="w-5 h-5 bg-[#D32F2F] text-white flex items-center justify-center font-black text-xs rounded-xs">
            S
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-[#D32F2F] text-xs">SURYA</span>
            <span className="text-[7px] font-semibold text-[#555555]">FOAM</span>
          </div>
        </div>
      );

    case 'fm-logistics':
      return (
        <div className={`flex items-center gap-1 bg-[#C9141D] text-white px-2.5 py-1 rounded-xs ${className}`}>
          <span className="font-black text-sm italic">fm</span>
          <span className="text-[8px] font-bold tracking-widest uppercase">LOGISTIC</span>
        </div>
      );

    default:
      return (
        <div className={`font-bold text-sm tracking-wide text-gray-700 ${className}`}>
          {id.toUpperCase()}
        </div>
      );
  }
};
