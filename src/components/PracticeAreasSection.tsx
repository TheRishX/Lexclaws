import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Shield,
  Scale,
  HeartHandshake,
  Building,
  Sparkles,
  Fingerprint,
  ShoppingBag,
  Scroll,
  MailWarning,
  Info,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';
import { PRACTICE_AREAS } from '../data';
import ContactPopups from './ContactPopups';

// Fast Practice Area Icon Resolver
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  Activity: Scale,
  HeartHandshake,
  Building,
  Sparkles,
  Fingerprint,
  ShoppingBag,
  Scroll,
  ScaleIcon: Scale,
  MailWarning
};

export default function PracticeAreasSection() {
  const [activeAreaId, setActiveAreaId] = useState<string | null>(null);
  const [popupState, setPopupState] = useState<{ isOpen: boolean; type: 'call' | 'whatsapp' | null; contextName: string }>({
    isOpen: false,
    type: null,
    contextName: ''
  });

  const openPopup = (type: 'call' | 'whatsapp', areaName: string) => {
    setPopupState({
      isOpen: true,
      type,
      contextName: `Practice Area: ${areaName}`
    });
  };

  return (
    <section id="practice-areas" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Specialized Spheres
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
            Comprehensive Practice Areas
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-lg mx-auto">
            Our legal network operates across multiple high-stakes judicial tiers, tribunals, and regulatory commissions.
          </p>
          <div className="w-12 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Practice Areas Grid Block */}
        <div id="practice-areas-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {PRACTICE_AREAS.map((area, idx) => {
            const IconComponent = iconMap[area.iconName] || Scale;
            const isHovered = activeAreaId === area.id;

            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onMouseEnter={() => setActiveAreaId(area.id)}
                onMouseLeave={() => setActiveAreaId(null)}
                onClick={() => openPopup('whatsapp', area.name)}
                id={`practice-card-${area.id}`}
                className={`relative p-5 bg-white border rounded-xl cursor-pointer transition-all duration-300 flex flex-col justify-between min-h-[190px] ${
                  isHovered
                    ? 'border-[#b5945b] shadow-md -translate-y-1.5'
                    : 'border-slate-150 shadow-sm'
                }`}
              >
                {/* Accent Gold Ring on hover */}
                {isHovered && (
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#b5945b] animate-ping" />
                )}

                <div className="space-y-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    isHovered ? 'bg-[#b5945b]/10 text-[#826639]' : 'bg-slate-50 text-slate-600'
                  }`}>
                    <IconComponent className="w-5 h-5 text-[#826639]" />
                  </div>
                  <h3 className="font-serif font-bold text-base text-slate-900 leading-tight">
                    {area.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed sm:leading-loose font-sans font-normal tracking-wide">
                    {area.description}
                  </p>
                </div>

                {/* Micro Info bar inside active card */}
                <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-[10px] font-sans font-medium text-slate-400">
                  <span className="uppercase">Legislation Code</span>
                  <div className="flex items-center gap-1">
                    <Info className="w-3 h-3 text-[#826639]" />
                    <span>Viewed Cases</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Consultation Prompt Board */}
        <div className="mt-16 bg-[#F5F1E6]/40 border border-[#b5945b]/15 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="font-serif font-bold text-lg text-slate-900 flex items-center justify-center md:justify-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#826639]" />
              Need representation for any of these practice cases?
            </h4>
            <p className="text-xs text-slate-500 font-sans leading-relaxed max-w-2xl">
              Lex Claws streamlines court procedures, organizes timelines, files statutory responses, and bridges communication with specialized defense attorneys quickly.
            </p>
          </div>
          <button
            onClick={() => {
              setPopupState({
                isOpen: true,
                type: 'whatsapp',
                contextName: 'Practice Areas General Help Desk'
              });
            }}
            className="w-full md:w-auto cursor-pointer bg-slate-100 hover:bg-[#826639] hover:text-white text-slate-800 text-xs font-semibold uppercase tracking-wider py-3 px-6 rounded transition-colors"
          >
            Request Appointment Now
          </button>
        </div>

      </div>

      {/* Render Dynamic Contact Popups */}
      <ContactPopups
        isOpen={popupState.isOpen}
        type={popupState.type}
        contextName={popupState.contextName}
        onClose={() => setPopupState({ isOpen: false, type: null, contextName: '' })}
      />
    </section>
  );
}
