import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, SERVICES_LIST, MANPOWER_CATEGORIES } from '../data/companyData';
import { useCopyContact } from './CopyContext';
import { submitFormToEmail } from '../utils/submitForm';

interface ContactProps {
  initialServiceId?: string;
}

export const ContactSection: React.FC<ContactProps> = ({ initialServiceId }) => {
  const { copyText } = useCopyContact();
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    email: '',
    phone: '',
    service: initialServiceId || SERVICES_LIST[0].title,
    manpowerCategory: 'All / Multiple Categories',
    headcount: '10-25 Employees',
    message: '',
    _gotcha: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.companyName.trim()) errs.companyName = 'Company name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Enter a valid corporate email';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (!/^[0-9+-\s]{8,15}$/.test(formData.phone)) {
      errs.phone = 'Enter a valid phone number';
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
      source: 'Home Contact Section',
      name: formData.name,
      companyName: formData.companyName,
      email: formData.email,
      phone: formData.phone,
      service: formData.service,
      manpowerCategory: formData.manpowerCategory,
      headcount: formData.headcount,
      message: formData.message,
      _gotcha: formData._gotcha,
    });
    setIsSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || 'Failed to send inquiry.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[#F7F5EF] py-20 sm:py-24 lg:py-28 border-b border-[#E8E4DC]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          
          {/* Left Column: Verified Contact Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-2.5">
                <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
                  LET'S CONNECT
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#171717] tracking-tight leading-tight mb-5">
                LET'S BUILD A <span className="text-[#F36B21]">STRONGER WORKFORCE</span> TOGETHER
              </h2>

              <p className="text-xs sm:text-sm text-[#555555] leading-relaxed mb-8">
                Reach out to our leadership and operations team at <strong>Sri Lakshmi Enterprises</strong> to discuss your contractual staffing, housekeeping, loading/unloading, security, or facility management requirements across India.
              </p>

              {/* Contact Information Blocks */}
              <div className="space-y-6">
                
                {/* Registered Office */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-white text-[#F36B21] border border-[#E8E4DC] flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block mb-1">
                      REGISTERED OFFICE
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-[#171717] leading-relaxed">
                      {COMPANY_INFO.registeredOffice.addressLine1},<br />
                      {COMPANY_INFO.registeredOffice.building},<br />
                      {COMPANY_INFO.registeredOffice.cityStateZip}
                    </p>
                  </div>
                </div>

                {/* Corporate Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-white text-[#F36B21] border border-[#E8E4DC] flex items-center justify-center shrink-0 shadow-xs">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block mb-1">
                      CORPORATE OFFICES PHONE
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
                          className="text-sm font-bold text-[#171717] hover:text-[#F36B21] transition-colors inline-block cursor-pointer"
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

                {/* Official Emails */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-white text-[#F36B21] border border-[#E8E4DC] flex items-center justify-center shrink-0 shadow-xs">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block mb-1">
                      EMAIL DIRECTORY
                    </span>
                    <div className="space-y-1">
                      <a
                        href={`mailto:${COMPANY_INFO.emails.primary}`}
                        onClick={(e) => {
                          e.preventDefault();
                          copyText(COMPANY_INFO.emails.primary, 'email');
                        }}
                        title="Click to copy email"
                        className="text-xs font-semibold text-[#171717] hover:text-[#F36B21] transition-colors block break-all cursor-pointer"
                      >
                        {COMPANY_INFO.emails.primary}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.operations}`}
                        onClick={(e) => {
                          e.preventDefault();
                          copyText(COMPANY_INFO.emails.operations, 'email');
                        }}
                        title="Click to copy email"
                        className="text-xs font-semibold text-[#171717] hover:text-[#F36B21] transition-colors block break-all cursor-pointer"
                      >
                        {COMPANY_INFO.emails.operations}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-white text-[#F36B21] border border-[#E8E4DC] flex items-center justify-center shrink-0 shadow-xs">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777777] block mb-1">
                      OPERATIONAL HOURS
                    </span>
                    <p className="text-xs font-bold text-[#171717]">
                      {COMPANY_INFO.workingHours}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom Guarantee Banner */}
            <div className="mt-8 pt-6 border-t border-[#E8E4DC] flex items-center gap-3 text-xs text-[#555555]">
              <ShieldCheck className="w-5 h-5 text-[#2F8B62] shrink-0" />
              <span>Full compliance adherence. We take 100% legal & operational responsibility of workers on your premises.</span>
            </div>
          </div>

          {/* Right Column: Clean White Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-7 sm:p-9 lg:p-10 rounded-xs border border-[#E8E4DC] shadow-[0_8px_30px_rgba(25,25,25,0.04)]">
              
              <div className="mb-6 pb-4 border-b border-[#F7F5EF]">
                <h3 className="text-xl font-extrabold text-[#171717] mb-1">
                  Send Us An Inquiry
                </h3>
                <p className="text-xs text-[#777777]">
                  Fill out the form below and our regional staffing coordinator will contact you promptly.
                </p>
              </div>

              {submitted ? (
                <div className="py-10 text-center animate-fadeIn">
                  <div className="w-14 h-14 bg-[#2F8B62]/10 text-[#2F8B62] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-[#171717] mb-2">Inquiry Successfully Transmitted</h4>
                  <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto mb-6">
                    Thank you, <strong className="text-[#171717]">{formData.name}</strong> from <strong className="text-[#171717]">{formData.companyName}</strong>. Your inquiry has been sent to our Hyderabad regional office, and a confirmation email has been sent to <span className="text-[#F36B21] font-semibold">{formData.email}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setFormData({
                        name: '',
                        companyName: '',
                        email: '',
                        phone: '',
                        service: SERVICES_LIST[0].title,
                        manpowerCategory: 'All / Multiple Categories',
                        headcount: '10-25 Employees',
                        message: '',
                        _gotcha: ''
                      });
                      setSubmitError(null);
                      setSubmitted(false);
                    }}
                    className="bg-[#F36B21] hover:bg-[#D95610] text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-xs transition-colors cursor-pointer"
                  >
                    Send Another Message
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
                    {/* Full Name */}
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#343434] mb-1.5">
                        Full Name <span className="text-[#F36B21]">*</span>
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
                        placeholder="e.g. ABC Manufacturing / 3PL Ltd"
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
                    {/* Work Email */}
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

                    {/* Phone Number */}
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Service Interest */}
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#343434] mb-1.5">
                        Service Category
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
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

                    {/* Headcount */}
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
                      Requirement Details / Facility Location
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Please specify manpower count, type of operations (housekeeping, loading/unloading, security, warehousing, production), shift details, or site location..."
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
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-xs transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-sm hover:-translate-y-0.5"
                    >
                      {isSubmitting ? (
                        <span>TRANSMITTING...</span>
                      ) : (
                        <>
                          <span>SEND INQUIRY</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
