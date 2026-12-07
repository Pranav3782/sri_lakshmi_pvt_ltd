import React, { useState } from 'react';
import { COMPANY_INFO, SERVICES_LIST, MANPOWER_CATEGORIES } from '../data/companyData';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, ShieldCheck, ChevronRight, Building2, User } from 'lucide-react';
import { useCopyContact } from '../components/CopyContext';
import { RevealSection } from '../components/RevealSection';
import { submitFormToEmail } from '../utils/submitForm';

export const ContactPage: React.FC = () => {
  const { copyText } = useCopyContact();
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    phone: '',
    email: '',
    requiredService: SERVICES_LIST[0].title,
    manpowerCategory: 'All / Multiple Categories',
    headcount: '10-25 Employees',
    message: '',
    _gotcha: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.companyName.trim()) errs.companyName = 'Company name is required';
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (!/^[0-9+-\s]{8,15}$/.test(formData.phone)) {
      errs.phone = 'Enter a valid phone number';
    }
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Enter a valid corporate email';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !validate()) return;

    setSubmitError(null);
    setIsSubmitting(true);
    const result = await submitFormToEmail({
      source: 'Contact Us Page',
      name: formData.name,
      companyName: formData.companyName,
      phone: formData.phone,
      email: formData.email,
      service: formData.requiredService,
      manpowerCategory: formData.manpowerCategory,
      headcount: formData.headcount,
      message: formData.message,
      _gotcha: formData._gotcha,
    });
    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || 'Failed to send enquiry.');
      return;
    }

    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      companyName: '',
      phone: '',
      email: '',
      requiredService: SERVICES_LIST[0].title,
      manpowerCategory: 'All / Multiple Categories',
      headcount: '10-25 Employees',
      message: '',
      _gotcha: ''
    });
    setErrors({});
    setSubmitError(null);
    setIsSubmitted(false);
  };

  return (
    <div className="bg-[#F7F5EF] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#171717] bg-dark-grid text-white py-16 sm:py-20 lg:py-24 border-b border-white/10 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
            <span className="hover:text-white cursor-pointer" onClick={() => window.location.hash = '#/'}>Home</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#F36B21]" />
            <span className="text-[#F36B21] font-semibold">Contact Us</span>
          </div>

          <RevealSection direction="up" delay={40}>
            <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#F36B21]/20 border border-[#F36B21]/40 px-3 py-1 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21]">
                GET IN TOUCH
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5 text-white font-sans">
              LET'S BUILD A <span className="text-[#F36B21]">STRONGER WORKFORCE</span> TOGETHER
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal mb-8 max-w-2xl">
              Connect directly with our regional operations coordinators at Sri Lakshmi Enterprises to discuss customized contractual staffing, facility housekeeping, loading/unloading, or security services.
            </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 2. Main Two-Column Contact & Enquiry Section */}
      <section className="py-16 sm:py-20 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Left Column (5 cols): Verified Company Coordinates */}
          <div className="lg:col-span-5 space-y-6">
            <RevealSection direction="right">
              <div className="space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-xs border border-[#E8E4DC] shadow-xs">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21] block mb-1">
                CORPORATE HEADQUARTERS
              </span>
              <h3 className="text-xl font-extrabold text-[#171717] mb-6">
                Verified Office Information
              </h3>

              <div className="space-y-6">
                {/* Registered Office */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] border border-[#F36B21]/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block mb-1">
                      REGISTERED OFFICE
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-[#171717] leading-relaxed">
                      {COMPANY_INFO.registeredOffice.addressLine1},<br />
                      {COMPANY_INFO.registeredOffice.building},<br />
                      {COMPANY_INFO.registeredOffice.cityStateZip}, {COMPANY_INFO.registeredOffice.country}
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] border border-[#F36B21]/20 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block mb-1">
                      CORPORATE PHONE / HELPLINE
                    </span>
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      {COMPANY_INFO.phones.map((ph) => (
                        <a
                          key={ph}
                          href={`tel:${ph.replace(/\s+/g, '')}`}
                          onClick={(e) => {
                            e.preventDefault();
                            copyText(ph, 'phone');
                          }}
                          title="Click to copy phone number"
                          className="text-sm sm:text-base font-extrabold text-[#171717] hover:text-[#F36B21] transition-colors inline-block cursor-pointer"
                        >
                          {ph}
                        </a>
                      ))}
                    </div>
                    <span className="text-[11px] text-[#777777] block mt-1">
                      Proprietor: {COMPANY_INFO.proprietor} ({COMPANY_INFO.subBrand}) • Click any number to copy
                    </span>
                  </div>
                </div>

                {/* Email Directory */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] border border-[#F36B21]/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block mb-1">
                      OFFICIAL EMAIL DIRECTORY
                    </span>
                    <div className="space-y-1.5 text-xs">
                      <div>
                        <span className="text-gray-400 block text-[10px]">Primary / Leadership:</span>
                        <a
                          href={`mailto:${COMPANY_INFO.emails.primary}`}
                          onClick={(e) => {
                            e.preventDefault();
                            copyText(COMPANY_INFO.emails.primary, 'email');
                          }}
                          title="Click to copy email"
                          className="font-bold text-[#171717] hover:text-[#F36B21] break-all cursor-pointer"
                        >
                          {COMPANY_INFO.emails.primary}
                        </a>
                      </div>
                      <div>
                        <span className="text-gray-400 block text-[10px]">Operations & Deployment:</span>
                        <a
                          href={`mailto:${COMPANY_INFO.emails.operations}`}
                          onClick={(e) => {
                            e.preventDefault();
                            copyText(COMPANY_INFO.emails.operations, 'email');
                          }}
                          title="Click to copy email"
                          className="font-bold text-[#171717] hover:text-[#F36B21] break-all cursor-pointer"
                        >
                          {COMPANY_INFO.emails.operations}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-[#FFF0E5] text-[#F36B21] border border-[#F36B21]/20 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block mb-1">
                      OPERATIONAL TIMINGS
                    </span>
                    <p className="text-xs font-bold text-[#171717]">
                      {COMPANY_INFO.workingHours}
                    </p>
                    <span className="text-[11px] text-[#2F8B62] font-semibold block mt-0.5">
                      ✓ Mobile supervisors active 24/7 on bikes & phones
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Statutory Compliance Note */}
            <div className="bg-[#171717] text-white p-6 rounded-xs border border-white/10 shadow-xs flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#2F8B62] shrink-0 mt-0.5" />
              <div className="text-xs text-gray-300">
                <strong className="text-white block mb-1">Statutory Legal Indemnity</strong>
                We assume total responsibility for workers engaged in your premises, adhering strictly to EPF, ESIC, Minimum Wages, and labor documentation with zero botheration for your management.
              </div>
            </div>

              </div>
            </RevealSection>
          </div>

          {/* Right Column (7 cols): Full Comprehensive Enquiry Form */}
          <div className="lg:col-span-7">
            <RevealSection direction="left" delay={100}>
              <div className="bg-white p-7 sm:p-9 lg:p-10 rounded-xs border border-[#E8E4DC] shadow-[0_8px_30px_rgba(25,25,25,0.04)]">
              
              <div className="mb-6 pb-4 border-b border-[#F7F5EF]">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21] block mb-1">
                  ENTERPRISE ENQUIRY FORM
                </span>
                <h3 className="text-2xl font-extrabold text-[#171717] mb-1">
                  Request Workforce or Service Proposal
                </h3>
                <p className="text-xs text-[#777777]">
                  Submit your facility or staffing requirements below. Our coordinator will provide customized rate cards within 2 business hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center animate-fadeIn">
                  <div className="w-16 h-16 bg-[#2F8B62]/10 text-[#2F8B62] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#2F8B62]/30">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h4 className="text-xl font-bold text-[#171717] mb-2">Inquiry Successfully Transmitted</h4>
                  <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you, <strong className="text-[#171717]">{formData.name}</strong> from <strong className="text-[#171717]">{formData.companyName}</strong>. Your enquiry has been received at our Medchal corporate office. We will reply to <span className="text-[#F36B21] font-semibold">{formData.email}</span> within 2 hours.
                  </p>
                  <button
                    onClick={handleReset}
                    className="bg-[#F36B21] hover:bg-[#D95610] text-white font-bold text-xs uppercase tracking-wider px-7 py-3 rounded-xs transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <input
                    type="text"
                    name="_gotcha"
                    value={formData._gotcha}
                    onChange={(e) => setFormData({ ...formData, _gotcha: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#343434] mb-1.5">
                        Your Name <span className="text-[#F36B21]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Ramesh Kumar"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        className={`w-full bg-[#F7F5EF] text-[#171717] text-sm px-4 py-3 rounded-xs border transition-colors focus:bg-white focus:outline-none ${
                          errors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E8E4DC] focus:border-[#F36B21]'
                        }`}
                      />
                      {errors.name && (
                        <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Company Name */}
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#343434] mb-1.5">
                        Company Name <span className="text-[#F36B21]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. ABC Logistics / Pharma Ltd"
                        value={formData.companyName}
                        onChange={(e) => {
                          setFormData({ ...formData, companyName: e.target.value });
                          if (errors.companyName) setErrors({ ...errors, companyName: '' });
                        }}
                        className={`w-full bg-[#F7F5EF] text-[#171717] text-sm px-4 py-3 rounded-xs border transition-colors focus:bg-white focus:outline-none ${
                          errors.companyName ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E8E4DC] focus:border-[#F36B21]'
                        }`}
                      />
                      {errors.companyName && (
                        <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.companyName}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#343434] mb-1.5">
                        Phone Number <span className="text-[#F36B21]">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: '' });
                        }}
                        className={`w-full bg-[#F7F5EF] text-[#171717] text-sm px-4 py-3 rounded-xs border transition-colors focus:bg-white focus:outline-none ${
                          errors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E8E4DC] focus:border-[#F36B21]'
                        }`}
                      />
                      {errors.phone && (
                        <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#343434] mb-1.5">
                        Work Email <span className="text-[#F36B21]">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. ramesh@company.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        className={`w-full bg-[#F7F5EF] text-[#171717] text-sm px-4 py-3 rounded-xs border transition-colors focus:bg-white focus:outline-none ${
                          errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E8E4DC] focus:border-[#F36B21]'
                        }`}
                      />
                      {errors.email && (
                        <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Required Service */}
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#343434] mb-1.5">
                        Required Service
                      </label>
                      <select
                        value={formData.requiredService}
                        onChange={(e) => setFormData({ ...formData, requiredService: e.target.value })}
                        className="w-full bg-[#F7F5EF] text-[#171717] text-xs px-3.5 py-3 rounded-xs border border-[#E8E4DC] focus:bg-white focus:border-[#F36B21] focus:outline-none cursor-pointer"
                      >
                        {SERVICES_LIST.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Manpower Category */}
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#343434] mb-1.5">
                        Manpower Category
                      </label>
                      <select
                        value={formData.manpowerCategory}
                        onChange={(e) => setFormData({ ...formData, manpowerCategory: e.target.value })}
                        className="w-full bg-[#F7F5EF] text-[#171717] text-xs px-3.5 py-3 rounded-xs border border-[#E8E4DC] focus:bg-white focus:border-[#F36B21] focus:outline-none cursor-pointer"
                      >
                        <option value="All / Multiple Categories">All / Multiple Categories</option>
                        {MANPOWER_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.title}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Number of Employees Required */}
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#343434] mb-1.5">
                        Headcount Required
                      </label>
                      <select
                        value={formData.headcount}
                        onChange={(e) => setFormData({ ...formData, headcount: e.target.value })}
                        className="w-full bg-[#F7F5EF] text-[#171717] text-xs px-3.5 py-3 rounded-xs border border-[#E8E4DC] focus:bg-white focus:border-[#F36B21] focus:outline-none cursor-pointer"
                      >
                        <option value="1-5 Employees">1-5 Employees</option>
                        <option value="5-10 Employees">5-10 Employees</option>
                        <option value="10-25 Employees">10-25 Employees</option>
                        <option value="25-50 Employees">25-50 Employees</option>
                        <option value="50-100 Employees">50-100 Employees</option>
                        <option value="100+ Large Workforce">100+ Large Workforce</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#343434] mb-1.5">
                      Operational Requirements / Site Location
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Please specify shift requirements (morning/evening/night), site location, machinery involved, or special instructions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#F7F5EF] text-[#171717] text-sm p-4 rounded-xs border border-[#E8E4DC] focus:bg-white focus:border-[#F36B21] focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xs bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-[11px] text-[#777777] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2F8B62]"></span>
                      <span>100% Statutory Compliance Guarantee • Immediate Response</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-xs transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-sm hover:-translate-y-0.5"
                    >
                      {isSubmitting ? (
                        <span>TRANSMITTING...</span>
                      ) : (
                        <>
                          <span>SUBMIT ENQUIRY</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              </div>
            </RevealSection>
          </div>

        </div>
      </section>
    </div>
  );
};
