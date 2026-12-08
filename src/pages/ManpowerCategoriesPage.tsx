import React from 'react';
import { MANPOWER_CATEGORIES, ManpowerCategory } from '../data/companyData';
import { ArrowRight, CheckCircle2, ShieldCheck, Award, Users, ChevronRight, Sparkles } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { RevealSection } from '../components/RevealSection';

interface ManpowerCategoriesPageProps {
  onOpenEnquiry: (categoryTitle?: string) => void;
  onNavigateContact: () => void;
}

export const ManpowerCategoriesPage: React.FC<ManpowerCategoriesPageProps> = ({
  onOpenEnquiry,
  onNavigateContact
}) => {
  return (
    <div className="bg-[#F7F5EF] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#171717] bg-dark-grid text-white py-16 sm:py-20 lg:py-24 border-b border-white/10 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
            <span className="hover:text-white cursor-pointer" onClick={() => window.location.hash = '#/'}>Home</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#F36B21]" />
            <span className="text-[#F36B21] font-semibold">Manpower Categories</span>
          </div>

          <RevealSection direction="up" delay={40}>
            <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#F36B21]/20 border border-[#F36B21]/40 px-3 py-1 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21]">
                TIERED WORKFORCE DEPLOYMENT
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5 text-white font-sans">
              MANPOWER <span className="text-[#F36B21]">CATEGORIES</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal mb-8 max-w-2xl">
              SRI LAXMI ENTERPRISES SERVICE structures its contractual workforce into four specialized tiers—from licensed engineers and certified machine operators to disciplined warehouse assistants and dedicated loading crews. Each category undergoes specialized vetting and safety orientation.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenEnquiry()}
                className="bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xs transition-all flex items-center gap-2 shadow-sm cursor-pointer hover:-translate-y-0.5"
              >
                <span>REQUEST CATEGORY RATE CARD</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <ShieldCheck className="w-4 h-4 text-[#2F8B62]" />
                <span>100% EPF, ESIC & Statutory Compliance</span>
              </div>
            </div>
            </div>
          </RevealSection>
        </div>

        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F36B21]/10 rounded-full blur-3xl -z-0 pointer-events-none"></div>
      </section>

      {/* 2. Four Categories Detailed Presentation */}
      <section className="py-16 sm:py-20 lg:py-24 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro strip */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21] block mb-2">
            STANDARDIZED WORKFORCE CLASSIFICATION
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#171717] tracking-tight">
            Matching the Right Talent to Every Operational Role
          </h2>
          <div className="w-12 h-1 bg-[#F36B21] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Categories Stacked Cards */}
        <div className="space-y-10 sm:space-y-12">
          {MANPOWER_CATEGORIES.map((cat, index) => (
            <RevealSection key={cat.id} delay={index * 80}>
              <div
                className="bg-white rounded-xs border border-[#E8E4DC] hover:border-[#F36B21] shadow-[0_6px_25px_rgba(25,25,25,0.04)] hover:shadow-[0_12px_36px_rgba(243,107,33,0.12)] transition-all duration-300 overflow-hidden"
              >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Category Image Column (5 cols) */}
                <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full overflow-hidden bg-gray-100">
                  <SafeImage
                    src={cat.imageUrl}
                    alt={cat.title}
                    category="engineering"
                    className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
                  
                  {/* Category Number Badge */}
                  <div className="absolute top-4 left-4 bg-[#171717]/90 backdrop-blur-xs text-white text-[11px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xs border border-white/10 flex items-center gap-1.5">
                    <span className="text-[#F36B21]">CATEGORY 0{index + 1}</span>
                  </div>

                  {/* Overlaid Title on Mobile/Tablet */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F36B21] block mb-1">
                      {cat.badge}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                      {cat.title}
                    </h3>
                  </div>
                </div>

                {/* Category Details Column (7 cols) */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    {/* Badge & Title */}
                    <div className="hidden lg:flex items-center justify-between mb-3">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F36B21] bg-[#FFF0E5] px-3 py-1 rounded-xs">
                        {cat.badge}
                      </span>
                      <span className="text-xs font-bold text-[#777777]">
                        Verified & Background Checked
                      </span>
                    </div>

                    <h3 className="hidden lg:block text-2xl font-black text-[#171717] mb-3">
                      {cat.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#343434] leading-relaxed mb-6 font-medium">
                      {cat.shortDesc}
                    </p>

                    <p className="text-xs sm:text-sm text-[#666666] leading-relaxed mb-5">
                      {cat.fullDesc}
                    </p>

                    {/* Plain-English Overview */}
                    {cat.simpleOverview && (
                      <div className="bg-[#FFF0E5]/70 border-l-4 border-[#F36B21] p-4 rounded-xs mb-6">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F36B21] block mb-1">
                          IN SIMPLE TERMS — HOW THEY HELP YOU
                        </span>
                        <p className="text-xs sm:text-sm text-[#171717] leading-relaxed font-medium">
                          {cat.simpleOverview}
                        </p>
                      </div>
                    )}

                    {/* Examples of Roles */}
                    <div className="mb-6">
                      <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#171717] mb-3 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#F36B21]" />
                        Key Examples &amp; Roles Supplied
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {cat.examples.map((ex, exIdx) => (
                          <div key={exIdx} className="flex items-start gap-2 text-xs text-[#343434] bg-[#F7F5EF] p-2 rounded-xs border border-[#E8E4DC]/60">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2F8B62] shrink-0 mt-0.5" />
                            <span className="font-semibold">{ex}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Where They Help & Why Choose This Tier */}
                    {(cat.whereTheyHelp || cat.whyChooseThisTier) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6 pt-4 border-t border-[#F7F5EF]">
                        {cat.whereTheyHelp && (
                          <div>
                            <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#171717] mb-2.5">
                              Day-to-Day Work They Handle
                            </h4>
                            <div className="space-y-2">
                              {cat.whereTheyHelp.map((item, wIdx) => (
                                <div key={wIdx} className="flex items-start gap-2 text-xs text-[#444444] leading-relaxed">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] shrink-0 mt-1.5"></span>
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {cat.whyChooseThisTier && (
                          <div>
                            <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#171717] mb-2.5">
                              Benefits for Your Business
                            </h4>
                            <div className="space-y-2">
                              {cat.whyChooseThisTier.map((benefit, bIdx) => (
                                <div key={bIdx} className="flex items-start gap-2 text-xs text-[#444444] leading-relaxed">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2F8B62] shrink-0 mt-0.5" />
                                  <span>{benefit}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Typical Roles Pills */}
                    {cat.typicalRoles.length > 0 && (
                      <div className="mb-6 pt-4 border-t border-[#F7F5EF]">
                        <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#777777] mb-2.5">
                          Common Job Titles Available
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {cat.typicalRoles.map((role, rIdx) => (
                            <span
                              key={rIdx}
                              className="text-[11px] font-semibold text-[#171717] bg-[#F7F5EF] border border-[#E8E4DC] px-2.5 py-1 rounded-xs"
                            >
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Key Attributes */}
                    <div className="mb-6 pt-4 border-t border-[#F7F5EF]">
                      <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#777777] mb-2.5">
                        Core Candidate Criteria
                      </h4>
                      <div className="space-y-1.5">
                        {cat.keyAttributes.map((attr, aIdx) => (
                          <div key={aIdx} className="flex items-start gap-2 text-xs text-[#555555]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21] shrink-0 mt-1.5"></span>
                            <span>{attr}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Row */}
                  <div className="pt-5 border-t border-[#E8E4DC] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs text-[#777777] text-center sm:text-left">
                      Available for contractual, seasonal, and need-based placement
                    </div>
                    
                    <button
                      onClick={() => onOpenEnquiry(cat.title)}
                      className="w-full sm:w-auto bg-[#171717] hover:bg-[#F36B21] text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <span>ENQUIRE FOR {cat.title.toUpperCase()}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

              </div>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* 3. Bottom Assurance Banner */}
        <RevealSection>
          <div className="mt-16 bg-[#171717] text-white p-8 sm:p-10 rounded-xs border border-white/10 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F36B21] block mb-1">
              CUSTOM WORKFORCE ROSTERS
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
              Need a Hybrid Mix of Skilled, Semi-Skilled & General Labor?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              SRI LAXMI ENTERPRISES SERVICE creates integrated workforce packages combining supervisors, technical specialists, machine hands, and loading gangs under a single transparent SLA.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={() => onOpenEnquiry()}
              className="w-full sm:w-auto bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs uppercase tracking-wider px-7 py-3.5 rounded-xs transition-colors cursor-pointer"
            >
              REQUEST CUSTOM ROSTER
            </button>
            <button
              onClick={onNavigateContact}
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xs transition-colors border border-white/20 cursor-pointer"
            >
              CONTACT OUR TEAM
            </button>
          </div>
          </div>
        </RevealSection>

      </section>
    </div>
  );
};
