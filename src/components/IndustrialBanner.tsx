import React from 'react';
import { ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface BannerProps {
  onDiscussClick: () => void;
}

export const IndustrialBanner: React.FC<BannerProps> = ({ onDiscussClick }) => {
  return (
    <section className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden">
      {/* Background Image with dark overlay */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1800&q=80"
          alt="Modern industrial manufacturing and logistics operations"
          category="warehouse"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark High-Contrast Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/95 via-[#171717]/85 to-[#171717]/70"></div>
        <div className="absolute inset-0 bg-dark-grid opacity-30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-[#F36B21]/20 border border-[#F36B21]/40 px-3 py-1 rounded-full mb-5">
            <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21]">
              INDUSTRIAL & LOGISTICS EXCELLENCE
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] mb-6 text-white font-sans">
            PEOPLE POWERING <br />
            <span className="text-[#F36B21]">BUSINESS PERFORMANCE</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8 max-w-2xl font-normal">
            Whether scaling high-throughput e-commerce fulfillment or optimizing multi-shift manufacturing, SRI LAXMI ENTERPRISES Pvt Ltd provides pre-vetted, disciplined, and legally compliant contractual manpower that drives operational velocity.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onDiscussClick}
              className="bg-[#F36B21] hover:bg-[#D95610] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-8 py-3.5 rounded-xs transition-all duration-150 flex items-center gap-2.5 shadow-md cursor-pointer hover:-translate-y-0.5"
            >
              <span>DISCUSS YOUR REQUIREMENTS</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 text-xs text-gray-300 pl-2">
              <ShieldCheck className="w-4 h-4 text-[#2F8B62]" />
              <span>Full statutory indemnification & on-site supervisors</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
