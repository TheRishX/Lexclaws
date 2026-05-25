import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert,
  Users,
  GlobeLock,
  Briefcase,
  FileText,
  Award,
  Scale,
  ArrowRight,
  BookOpen,
  X,
  MessageCircle,
  Clock,
  HelpCircle,
  FileQuestion,
  ChevronDown,
  ShieldCheck
} from 'lucide-react';
import { SERVICES_DATA, BRAND_INFO } from '../data';
import { LegalService } from '../types';

// Fast Lucide Icon Resolver
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldAlert,
  Users,
  GlobeLock,
  Briefcase,
  FileText,
  Award,
  ReceiptIndianRupee: Scale, // Fallback if not globally indexed
  Scale
};

export default function ServicesSection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'litigation' | 'corporate' | 'cyber-ip' | 'consultation'>('all');
  const [activeDetailedService, setActiveDetailedService] = useState<LegalService | null>(null);

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'litigation', label: 'Court Litigation' },
    { id: 'corporate', label: 'Corporate & Drafting' },
    { id: 'cyber-ip', label: 'Cyber & Intellectual Property' },
    { id: 'consultation', label: 'Legal Consultation' }
  ];

  const filteredServices = selectedCategory === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(service => service.category === selectedCategory);

  const handleOpenDetails = (service: LegalService) => {
    setActiveDetailedService(service);
  };

  const handleCloseDetails = () => {
    setActiveDetailedService(null);
  };

  // Generate specific pre-filled message for specific services
  const getWhatsAppLinkForService = (title: string) => {
    const baseText = `Hello Lex Claws team, I was reviewing your legal services on your website and would like a custom consultation regarding ${title}. Please assist me with the next steps.`;
    return `https://wa.me/919999714349?text=${encodeURIComponent(baseText)}`;
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Service Spectrum
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
            Our Primary Services
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-lg mx-auto">
            Comprehensive corporate and public advocacy, structured clearly to protect your rights, operations, and legacy.
          </p>
          <div className="w-12 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Filter Category Tabs */}
        <div id="service-category-tabs" className="flex flex-wrap justify-center items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`cursor-pointer px-4 sm:px-5 py-2.5 rounded-full text-xs font-sans font-medium uppercase tracking-wider transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-[#b5945b] hover:text-slate-950'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid with Animation */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const IconComponent = iconMap[service.icon] || Scale;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  key={service.id}
                  onClick={() => handleOpenDetails(service)}
                  id={`service-card-${service.id}`}
                  className="cursor-pointer bg-white border border-slate-150 p-6 rounded-xl hover:border-[#b5945b] transition-all flex flex-col justify-between group shadow-sm hover:shadow-md h-[270px] relative overflow-hidden"
                >
                  {/* Subtle top decoration */}
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-[#b5945b]/10 group-hover:bg-[#b5945b] transition-colors" />

                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-lg bg-[#F5F1E6]/80 flex items-center justify-center transition-colors group-hover:bg-[#F5F1E6]">
                      <IconComponent className="w-5.5 h-5.5 text-[#826639] transition-transform duration-300 group-hover:scale-120 group-hover:rotate-12" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-[#826639] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 font-sans line-clamp-3 leading-relaxed font-light">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-sans font-semibold text-[#826639]" id={`service-cta-${service.id}`}>
                    <span className="uppercase tracking-wider group-hover:underline">Explore Details</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Quick Help Callout inside Services section */}
        <div className="mt-14 p-6 sm:p-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-lg sm:text-xl font-bold">Unsure which sector your legal inquiry falls under?</h4>
            <p className="text-xs text-slate-350 font-sans">Reach out to our advisory assistants. We will categorize your problem within 15 minutes.</p>
          </div>
          <a
            href={BRAND_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center shrink-0 cursor-pointer bg-[#b5945b] hover:bg-[#826639] text-white text-xs font-semibold uppercase tracking-wider py-3.5 px-6 rounded transition-colors flex items-center justify-center gap-2 shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-white text-[#b5945b]" />
            <span>Consult Assistant</span>
          </a>
        </div>
      </div>

      {/* Slide-out Backdrop and Details Drawer */}
      <AnimatePresence>
        {activeDetailedService && (
          <>
            {/* Dark Overlay Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseDetails}
              className="fixed inset-0 bg-black z-50 transition-opacity"
            />

            {/* Slide up screen container for Drawer details */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 max-h-[85vh] sm:max-h-[75vh] bg-white z-50 rounded-t-2xl border-t border-[#b5945b]/20 shadow-2xl overflow-y-auto"
            >
              <div className="max-w-4xl mx-auto p-6 sm:p-8 relative">
                {/* Close Button */}
                <button
                  onClick={handleCloseDetails}
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full hover:bg-slate-100 transition-colors cursor-pointer text-slate-500 hover:text-slate-900"
                  aria-label="Close panel"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Content Header */}
                <div className="flex gap-4 items-start mb-6">
                  <div className="w-12 h-12 rounded-lg bg-[#F5F1E6] flex items-center justify-center shrink-0">
                    {React.createElement(iconMap[activeDetailedService.icon] || Scale, { className: "w-6 h-6 text-[#826639]" })}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#826639] uppercase tracking-wider font-semibold">LEX CLAWS PRACTICE SPECIFICS</span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950">
                      {activeDetailedService.title} Advocacy
                    </h2>
                  </div>
                </div>

                {/* Detailed Blocks */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-4 border-t border-slate-100">
                  <div className="md:col-span-7 space-y-4">
                    <h3 className="font-serif font-bold text-lg text-slate-900 flex items-center gap-1.5 text-slate-800">
                      <BookOpen className="w-4 h-4 text-[#826639]" />
                      Overview & Legal Scope
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-light">
                      {activeDetailedService.description}
                    </p>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                      <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#826639]" />
                        Response Timeline Info
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-sans">
                        Our advocacy consultants examine incoming requests within 2 hours. Official notices are drafted and queued for dispatch within 24-48 business hours of fee clearance and brief approvals.
                      </p>
                    </div>
                  </div>

                  {/* Core Services items list and CTA */}
                  <div className="md:col-span-5 space-y-6">
                    <div className="space-y-3.5">
                      <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#826639]" />
                        Key Spheres Handled:
                      </h3>
                      <ul className="space-y-2">
                        {activeDetailedService.detailedPoints.map((point, index) => (
                          <li key={index} className="flex gap-2.5 items-start text-xs sm:text-sm text-slate-650 font-sans font-light">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#826639] mt-2 shrink-0 animate-pulse" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <a
                        href={getWhatsAppLinkForService(activeDetailedService.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full cursor-pointer bg-slate-900 hover:bg-[#826639] text-white text-xs font-semibold uppercase tracking-wider py-4 rounded text-center transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                      >
                        <MessageCircle className="w-4 h-4 fill-white text-[#121212] group-hover:text-white" />
                        <span>Discuss {activeDetailedService.title} On WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Footer disclaimer inside drawer */}
                <div className="mt-6 pt-4 border-t border-slate-100 text-[10px] text-slate-400 font-sans flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-[#826639]" />
                  <span>Confidential notice: Shared queries are guarded under Indian Bar Council Non-Disclosure codes.</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
