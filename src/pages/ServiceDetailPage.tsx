import React from 'react';
import { SERVICES_LIST, ServiceItem } from '../data/companyData';
import { ArrowRight, CheckCircle2, ShieldCheck, ChevronRight, Sparkles, Building2, Phone, Mail, Award, Clock } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { RevealSection } from '../components/RevealSection';

interface ServiceDetailPageProps {
  serviceId: string;
  onOpenEnquiry: (serviceTitle?: string) => void;
  onNavigateServices: () => void;
  onNavigateContact: () => void;
  onSelectOtherService: (serviceId: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  serviceId,
  onOpenEnquiry,
  onNavigateServices,
  onNavigateContact,
  onSelectOtherService
}) => {
  // Find matching service
  const service = SERVICES_LIST.find(s => s.id === serviceId || s.slug === serviceId) || SERVICES_LIST[0];

  const otherServices = SERVICES_LIST.filter(s => s.id !== service.id).slice(0, 4);

  return (
    <div className="bg-[#F7F5EF] min-h-screen">
      {/* 1. Professional Hero Section with Banner Image */}
      <section className="relative bg-[#171717] bg-dark-grid text-white py-16 sm:py-20 lg:py-24 border-b border-white/10 overflow-hidden">
        
        {/* Background Image with Dark Vignette */}
        <div className="absolute inset-0 z-0 opacity-25">
          <SafeImage
            src={service.imageUrl}
            alt={service.title}
            category="warehouse"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/90 to-[#171717]/80"></div>
        </div>

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-5">
            <span className="hover:text-white cursor-pointer" onClick={() => window.location.hash = '#/'}>Home</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#F36B21]" />
            <span className="hover:text-white cursor-pointer" onClick={onNavigateServices}>Services</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#F36B21]" />
            <span className="text-[#F36B21] font-semibold">{service.category}</span>
          </div>

          <RevealSection direction="up" delay={40}>
            <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#F36B21]/20 border border-[#F36B21]/40 px-3 py-1 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21]">
                {service.category.toUpperCase()}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5 text-white font-sans">
              {service.title}
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal mb-8 max-w-2xl">
              {service.shortDesc}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenEnquiry(service.title)}
                className="bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xs transition-all flex items-center gap-2 shadow-sm cursor-pointer hover:-translate-y-0.5"
              >
                <span>REQUEST THIS WORKFORCE</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onNavigateContact}
                className="bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-xs transition-colors border border-white/20 cursor-pointer"
              >
                CONTACT OPERATIONS
              </button>
            </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 2. Main Service Content Body */}
      <section className="py-16 sm:py-20 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Left Column (8 cols): Service Details */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* 2.1 Service Overview */}
            <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-xs border border-[#E8E4DC] shadow-xs">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
                  DETAILED SERVICE OVERVIEW
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#171717] mb-4">
                Operational Excellence & Standards
              </h2>
              
              <div className="relative h-64 sm:h-80 w-full rounded-xs overflow-hidden mb-6 border border-[#E8E4DC]">
                <SafeImage
                  src={service.imageUrl}
                  alt={service.title}
                  category="warehouse"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white text-xs font-semibold bg-black/60 px-3 py-1.5 rounded-xs backdrop-blur-xs">
                  SRI LAXMI ENTERPRISES Pvt Ltd • On-Site Deployed Workforce
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#343434] leading-relaxed mb-6">
                {service.fullDesc}
              </p>

              {/* Core Features Pill Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#F7F5EF]">
                {service.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2.5 bg-[#F7F5EF] p-3 rounded-xs border border-[#E8E4DC]/60">
                    <CheckCircle2 className="w-4 h-4 text-[#2F8B62] shrink-0 mt-0.5" />
                    <span className="text-xs font-bold text-[#343434]">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2.2 List of Services Offered (Sub-services) */}
            <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-xs border border-[#E8E4DC] shadow-xs">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
                  SCOPES OF WORK
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#171717] mb-6">
                List of Services Offered Under {service.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.subServices.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-5 rounded-xs bg-[#F7F5EF] border border-[#E8E4DC] hover:border-[#F36B21] transition-all group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-extrabold text-[#F36B21] uppercase">0{sIdx + 1}</span>
                      <h4 className="text-sm font-extrabold text-[#171717] group-hover:text-[#F36B21] transition-colors">
                        {sub.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#555555] leading-relaxed">
                      {sub.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2.3 Benefits of Choosing SRI LAXMI ENTERPRISES Pvt Ltd */}
            <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-xs border border-[#E8E4DC] shadow-xs">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
                  CLIENT ADVANTAGES
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#171717] mb-6">
                Benefits of Choosing SRI LAXMI ENTERPRISES Pvt Ltd
              </h3>

              <div className="space-y-3.5">
                {service.benefits.map((benefit, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-3 p-3 bg-[#F7F5EF] rounded-xs border border-[#E8E4DC]/70">
                    <div className="w-6 h-6 rounded-xs bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center shrink-0 mt-0.5">
                      <Award className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-[#343434] leading-relaxed">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2.4 Industries Served */}
            <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-xs border border-[#E8E4DC] shadow-xs">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
                  TARGET OPERATIONAL ENVIRONMENTS
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#171717] mb-6">
                Key Industries Benefiting from this Solution
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {service.industriesServed.map((ind, iIdx) => (
                  <div key={iIdx} className="p-3 bg-[#F7F5EF] rounded-xs border border-[#E8E4DC] flex items-center gap-2 text-xs font-semibold text-[#171717]">
                    <Building2 className="w-4 h-4 text-[#F36B21] shrink-0" />
                    <span>{ind}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (4 cols): Sticky Sidebar Action Cards */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quick Enquiry Card */}
            <div className="bg-[#171717] text-white p-6 sm:p-7 rounded-xs border border-white/10 shadow-lg">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F36B21] block mb-1">
                INSTANT STAFFING QUOTE
              </span>
              <h4 className="text-lg font-extrabold text-white mb-2">
                Need {service.title}?
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed mb-6">
                Connect with our regional deployment coordinators to receive rate estimates and contract staffing options tailored to your facility.
              </p>

              <button
                onClick={() => onOpenEnquiry(service.title)}
                className="w-full bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs uppercase tracking-wider py-3 rounded-xs transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer mb-3"
              >
                <span>REQUEST ENQUIRY FOR THIS SERVICE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onNavigateContact}
                className="w-full bg-[#222222] hover:bg-[#333333] text-gray-300 text-xs font-bold uppercase tracking-wider py-2.5 rounded-xs transition-colors text-center cursor-pointer"
              >
                View Full Contact Page
              </button>

              <div className="mt-5 pt-4 border-t border-white/10 space-y-2 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#F36B21]" />
                  <span>Call: +91 99552 38528</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#2F8B62]" />
                  <span>Response SLA: Within 2 Hours</span>
                </div>
              </div>
            </div>

            {/* Other Services Navigation List */}
            <div className="bg-white p-6 rounded-xs border border-[#E8E4DC] shadow-xs">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#171717] mb-4 pb-2 border-b border-[#F7F5EF]">
                Explore Other Services
              </h4>

              <div className="space-y-2">
                {otherServices.map((other) => (
                  <button
                    key={other.id}
                    onClick={() => onSelectOtherService(other.id)}
                    className="w-full flex items-center justify-between p-2.5 hover:bg-[#FFF0E5] rounded-xs transition-colors text-left group cursor-pointer"
                  >
                    <span className="text-xs font-bold text-[#343434] group-hover:text-[#F36B21] transition-colors line-clamp-1">
                      {other.title}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#F36B21] shrink-0" />
                  </button>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-[#F7F5EF]">
                <button
                  onClick={onNavigateServices}
                  className="w-full text-center text-xs font-extrabold text-[#F36B21] hover:underline"
                >
                  View All Services Directory →
                </button>
              </div>
            </div>

            {/* Compliance Guarantee Card */}
            <div className="bg-white p-5 rounded-xs border border-[#E8E4DC] shadow-xs flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#2F8B62] shrink-0 mt-0.5" />
              <div className="text-xs text-[#555555]">
                <strong className="text-[#171717] block mb-0.5">100% Legal Indemnification</strong>
                SRI LAXMI ENTERPRISES Pvt Ltd assumes full statutory responsibility for EPF, ESIC, Minimum Wages, and labor documentation.
              </div>
            </div>

          </div>

        </div>

        {/* 3. Bottom Call To Action Banner */}
        <RevealSection>
          <div className="mt-16 bg-[#F36B21] text-white p-8 sm:p-10 rounded-xs shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-white/80 block mb-1">
              READY TO STRENGTHEN YOUR WORKFORCE?
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
              Get Started with {service.title} Today
            </h3>
            <p className="text-xs sm:text-sm text-white/90 max-w-xl">
              Our mobile field supervisors and computerized central team ensure immediate deployment, continuous supervision, and complete statutory peace of mind.
            </p>
          </div>

          <button
            onClick={() => onOpenEnquiry(service.title)}
            className="bg-[#171717] hover:bg-black text-white font-extrabold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xs transition-colors shrink-0 cursor-pointer shadow-md"
          >
            REQUEST A PROPOSAL
          </button>
          </div>
        </RevealSection>

      </section>
    </div>
  );
};
