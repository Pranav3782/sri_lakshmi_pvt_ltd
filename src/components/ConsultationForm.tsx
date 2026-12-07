import React, { useState } from 'react';
import { Send, ChevronDown, AlertCircle, Loader2 } from 'lucide-react';
import { SERVICES_LIST } from '../data/companyData';
import { submitFormToEmail } from '../utils/submitForm';
import { SubmissionModal } from './SubmissionModal';

export const ConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    serviceId: SERVICES_LIST[0].id,
    message: '',
    _gotcha: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    variant: 'success' | 'error';
    customerEmail?: string;
    customerEmailSent?: boolean;
  }>({ isOpen: false, variant: 'success' });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Work Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid work email';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
    } else if (!/^[0-9+-\s]{8,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !validate()) return;

    const submittedEmail = formData.email;
    setIsSubmitting(true);
    const serviceTitle = SERVICES_LIST.find((s) => s.id === formData.serviceId)?.title || formData.serviceId;
    const result = await submitFormToEmail({
      source: 'Home Consultation Banner',
      name: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      service: serviceTitle,
      message: formData.message,
      _gotcha: formData._gotcha,
    });
    setIsSubmitting(false);

    if (!result.ok) {
      setModalState({ isOpen: true, variant: 'error' });
      return;
    }

    setFormData({
      fullName: '',
      phone: '',
      email: '',
      serviceId: SERVICES_LIST[0].id,
      message: '',
      _gotcha: ''
    });
    setErrors({});
    setModalState({
      isOpen: true,
      variant: 'success',
      customerEmail: submittedEmail,
      customerEmailSent: result.customerEmailSent,
    });
  };

  return (
    <div id="consultation-panel" className="relative z-20 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 md:-mt-16 lg:-mt-20">
      <div className="bg-[#171717] bg-dark-grid text-white p-5 sm:p-7 md:p-8 lg:p-10 rounded-xs shadow-[0_12px_35px_rgba(0,0,0,0.25)] border border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 sm:mb-8 pb-5 sm:pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#F36B21]">
                CONSULTATION HERE!
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans">
              LET'S BUILD YOUR WORKFORCE
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-300 max-w-md font-normal leading-relaxed">
            Tell us what your business needs. Our experienced operations team will help you configure the right contractual workforce solution.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Full Name */}
              <div className="flex flex-col">
                <label className="text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                  Full Name <span className="text-[#F36B21]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter Full Name"
                  value={formData.fullName}
                  onChange={(e) => {
                    setFormData({ ...formData, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: '' });
                  }}
                  className={`bg-[#222222] text-white text-sm px-3.5 py-3 rounded-xs border transition-colors focus:outline-none ${
                    errors.fullName ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-700 focus:border-[#F36B21]'
                  }`}
                />
                {errors.fullName && (
                  <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.fullName}
                  </span>
                )}
              </div>

              {/* Phone */}
              <div className="flex flex-col">
                <label className="text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                  Phone Number <span className="text-[#F36B21]">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="Enter Phone Number"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: '' });
                  }}
                  className={`bg-[#222222] text-white text-sm px-3.5 py-3 rounded-xs border transition-colors focus:outline-none ${
                    errors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-700 focus:border-[#F36B21]'
                  }`}
                />
                {errors.phone && (
                  <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.phone}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <label className="text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                  Work Email <span className="text-[#F36B21]">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Enter Work Email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  className={`bg-[#222222] text-white text-sm px-3.5 py-3 rounded-xs border transition-colors focus:outline-none ${
                    errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-700 focus:border-[#F36B21]'
                  }`}
                />
                {errors.email && (
                  <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.email}
                  </span>
                )}
              </div>

              {/* Service Required */}
              <div className="flex flex-col">
                <label className="text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                  Service Required <span className="text-[#F36B21]">*</span>
                </label>
                <div className="relative">
                  <select
                    value={formData.serviceId}
                    onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                    className="w-full bg-[#222222] text-white text-xs sm:text-sm px-3.5 py-3 rounded-xs border border-gray-700 focus:border-[#F36B21] focus:outline-none appearance-none pr-8 cursor-pointer"
                  >
                    {SERVICES_LIST.map((srv) => (
                      <option key={srv.id} value={srv.id} className="bg-[#171717] text-white">
                        {srv.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Message / Needs */}
              <div className="flex flex-col">
                <label className="text-[11px] font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                  Requirements / City
                </label>
                <input
                  type="text"
                  placeholder="e.g. 50 warehouse staff, Medchal"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-[#222222] text-white text-sm px-3.5 py-3 rounded-xs border border-gray-700 focus:border-[#F36B21] focus:outline-none"
                />
              </div>
            </div>

            {/* Submit Action Row */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2F8B62]"></span>
                  Immediate Response (Within 2 Hours)
                </span>
                <span className="hidden md:inline text-gray-600">|</span>
                <span className="hidden md:flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F36B21]"></span>
                  Contractual, Casual & Need-Based Manpower
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-[#F36B21] hover:bg-[#D95610] disabled:opacity-70 disabled:cursor-not-allowed text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase px-7 py-3 rounded-xs flex items-center justify-center gap-3 transition-all duration-150 cursor-pointer shadow-md hover:-translate-y-0.5"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>SENDING REQUEST...</span>
                  </>
                ) : (
                  <>
                    <span>REQUEST A CONSULTATION</span>
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                      <Send className="w-3.5 h-3.5" />
                    </div>
                  </>
                )}
              </button>
            </div>
          </form>
      </div>

      <SubmissionModal
        isOpen={modalState.isOpen}
        variant={modalState.variant}
        customerEmail={modalState.customerEmail}
        customerEmailSent={modalState.customerEmailSent}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        onRetry={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
};
