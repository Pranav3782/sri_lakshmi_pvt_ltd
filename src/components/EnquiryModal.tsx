import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, AlertCircle, Building2, Users, Briefcase, Phone, Mail, User } from 'lucide-react';
import { SERVICES_LIST, MANPOWER_CATEGORIES } from '../data/companyData';
import { submitFormToEmail } from '../utils/submitForm';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialCategoryId?: string;
  initialIndustryName?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
  initialCategoryId,
  initialIndustryName
}) => {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    phone: '',
    email: '',
    requiredService: '',
    manpowerCategory: '',
    headcount: '10-25 Employees',
    message: '',
    _gotcha: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const selectedService = SERVICES_LIST.find(s => s.id === initialServiceId || s.slug === initialServiceId);
      const selectedCategory = MANPOWER_CATEGORIES.find(c => c.id === initialCategoryId || c.slug === initialCategoryId);

      setFormData(prev => ({
        ...prev,
        requiredService: selectedService ? selectedService.title : (prev.requiredService || SERVICES_LIST[0].title),
        manpowerCategory: selectedCategory ? selectedCategory.title : (prev.manpowerCategory || 'All / Multiple Categories'),
        message: initialIndustryName ? `Enquiry regarding workforce solutions for ${initialIndustryName}. ` : prev.message
      }));
      setIsSubmitted(false);
      setErrors({});
    }
  }, [isOpen, initialServiceId, initialCategoryId, initialIndustryName]);

  if (!isOpen) return null;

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
      errs.email = 'Enter a valid work email';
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
      source: 'Get a Quote / Enquiry Modal',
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
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xs max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8E4DC] relative my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-[#171717] hover:bg-gray-100 rounded-xs transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center animate-fadeIn">
            <div className="w-16 h-16 bg-[#2F8B62]/10 text-[#2F8B62] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#2F8B62]/30">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21] block mb-1">
              REQUEST TRANSMITTED
            </span>
            <h3 className="text-2xl font-extrabold text-[#171717] mb-3">
              Workforce Enquiry Received
            </h3>
            <p className="text-sm text-[#555555] max-w-md mx-auto mb-6 leading-relaxed">
              Thank you, <strong className="text-[#171717]">{formData.name}</strong> from <strong className="text-[#171717]">{formData.companyName}</strong>. Our corporate deployment team at <strong>Sri Lakshmi Enterprises</strong> will contact you at <span className="text-[#F36B21] font-semibold">{formData.phone}</span> / <span className="text-[#F36B21] font-semibold">{formData.email}</span> within 2 business hours with statutory rate cards and customized service proposals.
            </p>
            <div className="bg-[#F7F5EF] p-4 rounded-xs border border-[#E8E4DC] max-w-md mx-auto text-left text-xs text-[#555555] mb-6 space-y-1.5">
              <div><strong className="text-[#171717]">Service Requested:</strong> {formData.requiredService}</div>
              <div><strong className="text-[#171717]">Manpower Category:</strong> {formData.manpowerCategory}</div>
              <div><strong className="text-[#171717]">Estimated Headcount:</strong> {formData.headcount}</div>
            </div>
            <button
              onClick={handleReset}
              className="bg-[#F36B21] hover:bg-[#D95610] text-white font-bold text-xs uppercase tracking-wider px-8 py-3 rounded-xs transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F36B21]">
                SRI LAKSHMI ENTERPRISES
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#171717] mb-1 font-sans">
              Request a Corporate Workforce Quote
            </h3>
            <p className="text-xs sm:text-sm text-[#777777] mb-6">
              Share your staffing, housekeeping, or security requirements. We provide compliant contractual manpower with 100% on-site responsibility.
            </p>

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
                    Your Name <span className="text-[#F36B21]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      className={`w-full bg-[#F7F5EF] text-[#171717] text-sm px-3.5 py-2.5 rounded-xs border transition-colors focus:bg-white focus:outline-none ${
                        errors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E8E4DC] focus:border-[#F36B21]'
                      }`}
                    />
                  </div>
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
                    className={`w-full bg-[#F7F5EF] text-[#171717] text-sm px-3.5 py-2.5 rounded-xs border transition-colors focus:bg-white focus:outline-none ${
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
                    className={`w-full bg-[#F7F5EF] text-[#171717] text-sm px-3.5 py-2.5 rounded-xs border transition-colors focus:bg-white focus:outline-none ${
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
                    className={`w-full bg-[#F7F5EF] text-[#171717] text-sm px-3.5 py-2.5 rounded-xs border transition-colors focus:bg-white focus:outline-none ${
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
                    className="w-full bg-[#F7F5EF] text-[#171717] text-xs px-3 py-2.5 rounded-xs border border-[#E8E4DC] focus:bg-white focus:border-[#F36B21] focus:outline-none cursor-pointer"
                  >
                    {SERVICES_LIST.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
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
                    className="w-full bg-[#F7F5EF] text-[#171717] text-xs px-3 py-2.5 rounded-xs border border-[#E8E4DC] focus:bg-white focus:border-[#F36B21] focus:outline-none cursor-pointer"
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
                    className="w-full bg-[#F7F5EF] text-[#171717] text-xs px-3 py-2.5 rounded-xs border border-[#E8E4DC] focus:bg-white focus:border-[#F36B21] focus:outline-none cursor-pointer"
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
                  Message / Facility Details & Location
                </label>
                <textarea
                  rows={3}
                  placeholder="Specify shifts, job requirements, facility address, or deployment timeframe..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#F7F5EF] text-[#171717] text-sm p-3.5 rounded-xs border border-[#E8E4DC] focus:bg-white focus:border-[#F36B21] focus:outline-none resize-none"
                ></textarea>
              </div>

              {submitError && (
                <div className="p-3 rounded-xs bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Submit CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#F7F5EF]">
                <div className="text-[11px] text-[#777777] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2F8B62]"></span>
                  <span>100% Statutory Legal Compliance (EPF, ESIC & Minimum Wages)</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-1/3 sm:w-auto px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-gray-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-2/3 sm:w-auto bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs uppercase tracking-wider px-6 py-2.5 rounded-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:-translate-y-0.5"
                  >
                    {isSubmitting ? (
                      <span>SENDING...</span>
                    ) : (
                      <>
                        <span>SUBMIT ENQUIRY</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
