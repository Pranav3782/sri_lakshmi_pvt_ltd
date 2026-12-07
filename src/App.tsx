import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ConsultationForm } from './components/ConsultationForm';
import { FeatureSection } from './components/FeatureSection';
import { ClientLogoStrip } from './components/ClientLogoStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { IndustrialBanner } from './components/IndustrialBanner';
import { StrategySection } from './components/StrategySection';
import { SpecializationSection } from './components/SpecializationSection';
import { ClientsSection } from './components/ClientsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { EnquiryModal } from './components/EnquiryModal';
import { RevealSection } from './components/RevealSection';
import { CopyProvider } from './components/CopyContext';

// Dedicated New Pages
import { ManpowerCategoriesPage } from './pages/ManpowerCategoriesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

import { MANPOWER_CATEGORIES, INDUSTRIES_SERVED, SERVICES_LIST } from './data/companyData';
import { ArrowRight, ChevronRight, Sparkles, Building2, Users, ShieldCheck } from 'lucide-react';
import { SafeImage } from './components/SafeImage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryModalService, setEnquiryModalService] = useState<string | undefined>(undefined);
  const [enquiryModalCategory, setEnquiryModalCategory] = useState<string | undefined>(undefined);
  const [enquiryModalIndustry, setEnquiryModalIndustry] = useState<string | undefined>(undefined);

  // Sync with window.location.hash
  useEffect(() => {
    const parseHash = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (!hash || hash === 'home') {
        setCurrentRoute('home');
      } else if (hash.startsWith('services/') || hash.startsWith('service-')) {
        const id = hash.replace('services/', '').replace('service-', '');
        setCurrentRoute(`service-${id}`);
      } else {
        setCurrentRoute(hash);
      }
    };

    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  const navigateTo = (route: string) => {
    setCurrentRoute(route);
    let hashTarget = '#/' + route;
    if (route === 'home') hashTarget = '#/';
    if (route.startsWith('service-')) {
      const id = route.replace('service-', '');
      hashTarget = '#/services/' + id;
    }
    window.location.hash = hashTarget;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnquiry = (options?: { service?: string; category?: string; industry?: string }) => {
    setEnquiryModalService(options?.service);
    setEnquiryModalCategory(options?.category);
    setEnquiryModalIndustry(options?.industry);
    setEnquiryModalOpen(true);
  };

  const scrollToHomeSection = (sectionId: string) => {
    if (currentRoute !== 'home') {
      setCurrentRoute('home');
      window.location.hash = '#/';
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  // Render current view
  const renderCurrentPage = () => {
    // 1. Service Detail Pages
    if (currentRoute.startsWith('service-')) {
      const serviceId = currentRoute.replace('service-', '');
      return (
        <ServiceDetailPage
          serviceId={serviceId}
          onOpenEnquiry={(serviceTitle) => handleOpenEnquiry({ service: serviceTitle })}
          onNavigateServices={() => navigateTo('services')}
          onNavigateContact={() => navigateTo('contact')}
          onSelectOtherService={(otherId) => navigateTo(`service-${otherId}`)}
        />
      );
    }

    // 2. Services Directory Page
    if (currentRoute === 'services') {
      return (
        <ServicesPage
          onSelectService={(serviceId) => navigateTo(`service-${serviceId}`)}
          onOpenEnquiry={(serviceTitle) => handleOpenEnquiry({ service: serviceTitle })}
        />
      );
    }

    // 3. Manpower Categories Dedicated Page
    if (currentRoute === 'manpower-categories') {
      return (
        <ManpowerCategoriesPage
          onOpenEnquiry={(categoryTitle) => handleOpenEnquiry({ category: categoryTitle })}
          onNavigateContact={() => navigateTo('contact')}
        />
      );
    }

    // 4. Industries We Serve Dedicated Page
    if (currentRoute === 'industries') {
      return (
        <IndustriesPage
          onOpenEnquiry={(industryName) => handleOpenEnquiry({ industry: industryName })}
          onNavigateContact={() => navigateTo('contact')}
        />
      );
    }

    // 5. About Us Page
    if (currentRoute === 'about') {
      return (
        <AboutPage
          onOpenEnquiry={() => handleOpenEnquiry()}
          onNavigateContact={() => navigateTo('contact')}
        />
      );
    }

    // 6. Contact Us Page
    if (currentRoute === 'contact') {
      return <ContactPage />;
    }

    // 7. Default Flagship Home Page
    return (
      <>
        {/* Hero Section: SRI LAXMI ENTERPRISES Pvt Ltd Corporate Workforce Solutions */}
        <HeroSection
          onExploreClick={() => navigateTo('services')}
          onAboutClick={() => navigateTo('about')}
        />

        {/* Workforce Consultation Banner (Overlapping) */}
        <RevealSection>
          <ConsultationForm />
        </RevealSection>

        {/* Why Choose Us: Unwavering Commitment to Excellence */}
        <RevealSection>
          <FeatureSection />
        </RevealSection>

        {/* Client Logo Strip: Horizontal Brand Marquee */}
        <RevealSection>
          <ClientLogoStrip />
        </RevealSection>

        {/* Services Section: 7 Core Services with Detail & Enquiry Links */}
        <RevealSection>
          <ServicesSection
            onRequestQuoteForService={(serviceId) => {
              const s = SERVICES_LIST.find(x => x.id === serviceId);
              handleOpenEnquiry({ service: s?.title });
            }}
            onNavigateToService={(serviceId) => navigateTo(`service-${serviceId}`)}
          />
        </RevealSection>

        {/* HOME FEATURE 1: Dedicated Manpower Categories Preview Card */}
        <RevealSection>
          <section className="bg-white py-16 sm:py-20 border-b border-[#E8E4DC]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
                    TIERED WORKFORCE
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171717] tracking-tight">
                  Manpower <span className="text-[#F36B21]">Categories</span>
                </h2>
              </div>
              <button
                onClick={() => navigateTo('manpower-categories')}
                className="text-xs font-extrabold uppercase tracking-wider text-[#F36B21] hover:text-[#D95610] flex items-center gap-1.5 cursor-pointer"
              >
                <span>View All 4 Categories & Scopes</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {MANPOWER_CATEGORIES.map((cat, idx) => (
                <RevealSection key={cat.id} delay={idx * 85} className="h-full">
                  <div
                    className="h-full bg-[#F7F5EF] rounded-xs border border-[#E8E4DC] hover:border-[#F36B21] transition-all duration-200 flex flex-col justify-between group cursor-pointer overflow-hidden shadow-xs hover:shadow-md"
                    onClick={() => navigateTo('manpower-categories')}
                  >
                  <div>
                    {/* Category Image Header */}
                    <div className="h-32 w-full overflow-hidden bg-gray-100 relative">
                      <SafeImage
                        src={cat.imageUrl}
                        alt={cat.title}
                        category="engineering"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute top-2.5 left-2.5 bg-[#171717]/80 backdrop-blur-xs text-white text-[9px] font-extrabold px-2 py-0.5 rounded-xs uppercase tracking-wider">
                        Category 0{idx + 1}
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="text-sm font-extrabold text-[#171717] mb-1.5 group-hover:text-[#F36B21] transition-colors line-clamp-1">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-[#555555] leading-relaxed line-clamp-2">
                        {cat.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-3.5 pt-2 border-t border-[#E8E4DC]/60 flex items-center justify-between text-xs font-bold text-[#171717] group-hover:text-[#F36B21]">
                    <span>Explore Roles</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#F36B21]" />
                  </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
          </section>
        </RevealSection>

        {/* Full-Width Industrial Image Banner */}
        <RevealSection>
          <IndustrialBanner onDiscussClick={() => handleOpenEnquiry()} />
        </RevealSection>

        {/* HOME FEATURE 2: Industries We Serve Preview Section */}
        <RevealSection>
          <section className="bg-[#F7F5EF] py-16 sm:py-20 border-b border-[#E8E4DC]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#F36B21]"></span>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#777777]">
                    SECTORS COVERED
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171717] tracking-tight">
                  Industries <span className="text-[#F36B21]">We Serve</span>
                </h2>
              </div>
              <button
                onClick={() => navigateTo('industries')}
                className="text-xs font-extrabold uppercase tracking-wider text-[#F36B21] hover:text-[#D95610] flex items-center gap-1.5 cursor-pointer"
              >
                <span>View All 8 Industry Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {INDUSTRIES_SERVED.map((ind, idx) => (
                <RevealSection key={ind.id} delay={(idx % 4) * 75} className="h-full">
                  <div
                    onClick={() => navigateTo('industries')}
                    className="h-full bg-white p-4 rounded-xs border border-[#E8E4DC] hover:border-[#F36B21] hover:shadow-md transition-all duration-200 cursor-pointer group"
                  >
                    <div className="h-28 w-full rounded-xs overflow-hidden mb-3 bg-gray-100">
                      <SafeImage
                        src={ind.imageUrl}
                        alt={ind.name}
                        category="warehouse"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-xs font-extrabold text-[#171717] group-hover:text-[#F36B21] transition-colors line-clamp-1 mb-1">
                      {ind.name}
                    </h3>
                    <span className="text-[10px] text-[#777777] block line-clamp-1">
                      {ind.tagline}
                    </span>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
          </section>
        </RevealSection>

        {/* About Section: Reliable Workforce Solutions & Vision/Mission */}
        <RevealSection>
          <AboutSection onLearnMore={() => navigateTo('about')} />
        </RevealSection>

        {/* Scale Up Strategy: 4 Roadmap Pillars */}
        <RevealSection>
          <StrategySection />
        </RevealSection>

        {/* Key Areas of Specialization */}
        <RevealSection>
          <SpecializationSection onSelectArea={(areaTitle) => handleOpenEnquiry({ service: areaTitle })} />
        </RevealSection>

        {/* Esteemed Clients: 22 Client Brands Grid */}
        <RevealSection>
          <ClientsSection />
        </RevealSection>

        {/* Contact Section: Verified Coordinates & Form */}
        <RevealSection>
          <ContactSection />
        </RevealSection>
      </>
    );
  };

  return (
    <CopyProvider>
      <div className="min-h-screen flex flex-col bg-[#F7F5EF] text-[#343434] selection:bg-[#F36B21] selection:text-white font-sans overflow-x-clip">
        
        {/* 1. Sticky Navigation Bar */}
        <Navbar
          currentRoute={currentRoute}
          onNavigate={navigateTo}
          onOpenEnquiry={() => handleOpenEnquiry()}
        />

        {/* 2. Main Page Render */}
        <main className="flex-grow">
          {renderCurrentPage()}
        </main>

        {/* 3. Universal Premium Footer */}
        <Footer onNavigate={navigateTo} />

        {/* 4. Universal Enquiry Modal */}
        <EnquiryModal
          isOpen={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          initialServiceId={enquiryModalService}
          initialCategoryId={enquiryModalCategory}
          initialIndustryName={enquiryModalIndustry}
          sourcePage={
            currentRoute === 'about'
              ? 'About Us Page'
              : currentRoute === 'services'
                ? 'Services Page'
                : currentRoute.startsWith('service-')
                  ? 'Service Detail Page'
                  : currentRoute === 'manpower-categories'
                    ? 'Manpower Categories Page'
                    : currentRoute === 'industries'
                      ? 'Industries Page'
                      : currentRoute === 'contact'
                        ? 'Contact Us Page'
                        : 'Home Page'
          }
        />

        {/* 5. Floating Back to Top Button */}
        <BackToTop />
      </div>
    </CopyProvider>
  );
}
