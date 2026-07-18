import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building, ShieldCheck, Zap, Globe, HeartHandshake, Briefcase, ChevronRight, MessageSquare, PhoneCall } from 'lucide-react';
import ContactPopups from './ContactPopups';

interface ClientSegment {
  id: string;
  name: string;
  description: string;
  stat: string;
  icon: React.ComponentType<{ className?: string }>;
  tags: string[];
}

const CLIENT_SEGMENTS: ClientSegment[] = [
  {
    id: 'startups',
    name: 'Tech Startups & LLPs',
    description: 'Specialized corporate setups, shareholder agreements, seed capital compliance, and proprietary software copyright filings.',
    stat: '1,200+ Incorporated',
    icon: Zap,
    tags: ['MCA Filings', 'LLP Agreements', 'DIPP Recognition']
  },
  {
    id: 'ecommerce',
    name: 'eCommerce & Direct-to-Consumer Brands',
    description: 'Active brand monitoring registries, trademark registrations, fake seller takedowns, and digital payment legal audits.',
    stat: '4,500+ Marks Protected',
    icon: ShieldCheck,
    tags: ['IP Protection', 'Infringement Notices', 'T&C Drafting']
  },
  {
    id: 'exporters',
    name: 'Exporters & Cross-Border Firms',
    description: 'Global patent filings via PCT, international trademark filing, foreign remittance regulatory filings, and tax credit bookkeeping.',
    stat: '350+ Global Clients',
    icon: Globe,
    tags: ['WIPO Filings', 'FEMA Advisory', 'GST Refund']
  },
  {
    id: 'retail',
    name: 'Retail & Multi-Store Enterprises',
    description: 'Periodic GST filings, books of accounts, Shops & Establishment licenses, and commercial lease drafting.',
    stat: '₹120Cr+ Tax Managed',
    icon: Building,
    tags: ['GST Compliance', 'Tax Audits', 'Lease Agreements']
  },
  {
    id: 'creative',
    name: 'Creative Agencies & Media Houses',
    description: 'Literary and cinematographic copyright registrations, license contracts, licensing agreements, and trademark objection defense.',
    stat: '8,000+ Creative Assets',
    icon: HeartHandshake,
    tags: ['Copyrights', 'Artist Contracts', 'Objections Reply']
  },
  {
    id: 'manufacturers',
    name: 'Industrial & Manufacturing Units',
    description: 'Pollution control clearances, labor laws advising, secretarial reporting audits, and statutory registration renewals.',
    stat: '180+ Industrial Plants',
    icon: Briefcase,
    tags: ['Environment NOCs', 'Labor Law', 'Secretarial Audits']
  }
];

export default function ClientsSection() {
  const [activeSegment, setActiveSegment] = useState<string | null>(null);
  const [popupState, setPopupState] = useState<{
    isOpen: boolean;
    type: 'call' | 'whatsapp' | null;
    contextName: string;
  }>({
    isOpen: false,
    type: null,
    contextName: ''
  });

  const triggerIntake = (type: 'call' | 'whatsapp', segmentName: string) => {
    setPopupState({
      isOpen: true,
      type,
      contextName: `Corporate Counsel: ${segmentName}`
    });
  };

  return (
    <section id="clients" className="py-20 md:py-28 bg-white border-b border-[#b5945b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Corporate Trust
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-950 tracking-tight">
            Trusted by Creators, Startups & Global Enterprises
          </h2>
          <div className="w-16 h-[2px] bg-[#b5945b] mx-auto mt-4"></div>
          <p className="text-sm md:text-base text-slate-600 font-sans leading-relaxed max-w-2xl mx-auto">
            From single-member startups to high-volume cross-border exporters, we manage compliance filings, statutory registrations, and IP safeguards.
          </p>
        </div>

        {/* Stats Grid Dashboard */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { value: '12,000+', label: 'Filings Handled Successfully' },
            { value: '99.4%', label: 'Objection Acceptance Rate' },
            { value: '₹500Cr+', label: 'Client Asset Liability Safeguarded' },
            { value: '24/7', label: 'Express WhatsApp Support Coverage' }
          ].map((stat, i) => (
            <div key={i} className="bg-[#FCFAF6] border border-slate-150 p-6 rounded-2xl text-center shadow-sm hover:border-[#b5945b]/30 transition-all">
              <span className="block font-serif text-3xl md:text-4xl font-bold text-slate-950">
                {stat.value}
              </span>
              <span className="block font-sans text-xs font-semibold text-slate-500 uppercase tracking-wide mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Client Segments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CLIENT_SEGMENTS.map((segment, idx) => {
            const Icon = segment.icon;
            const isHovered = activeSegment === segment.id;
            return (
              <motion.div
                key={segment.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onMouseEnter={() => setActiveSegment(segment.id)}
                onMouseLeave={() => setActiveSegment(null)}
                onClick={() => triggerIntake('whatsapp', segment.name)}
                id={`client-card-${segment.id}`}
                className={`relative p-6 bg-[#FCFAF6] border rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between min-h-[280px] ${
                  isHovered
                    ? 'border-[#b5945b] bg-white shadow-xl -translate-y-1'
                    : 'border-slate-150 shadow-sm'
                }`}
              >
                {/* Visual Segment Header */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                      isHovered ? 'bg-[#826639] text-white' : 'bg-slate-100 text-slate-700'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-[#826639] bg-[#b5945b]/10 py-1 px-3 rounded-full">
                      {segment.stat}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-slate-950 leading-tight">
                    {segment.name}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed mt-2.5">
                    {segment.description}
                  </p>
                </div>

                {/* Tags and Action trigger */}
                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {segment.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[10px] font-sans font-medium bg-slate-100 text-slate-700 rounded px-2 py-0.5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center text-xs font-semibold uppercase tracking-wider text-[#826639] group-hover:text-slate-950 transition-colors">
                    <span>Connect Corporate Counsel</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Corporate Trust Prompt banner */}
        <div className="mt-16 bg-slate-950 text-white rounded-3xl p-8 md:p-12 border border-[#b5945b]/20 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-5 pointer-events-none">
            <Building className="w-full h-full text-[#b5945b]" />
          </div>
          
          <div className="relative z-10 max-w-3xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3.5 text-center md:text-left">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#b5945b] block">
                Enterprise & Startup Packages
              </span>
              <h3 className="text-2xl font-serif font-bold tracking-tight">
                Require Comprehensive Monthly Filing Support?
              </h3>
              <p className="text-xs sm:text-sm text-slate-350 leading-relaxed font-sans max-w-xl">
                We design specialized retainer packages encompassing daily bookkeeping, monthly GST filings, quarterly secretarial reporting, and regular trademark monitoring.
              </p>
            </div>
            
            <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={() => triggerIntake('whatsapp', 'Enterprise Monthly Retainer')}
                className="cursor-pointer text-xs font-semibold uppercase tracking-widest bg-[#00A86B] hover:bg-[#00965E] text-white py-3 px-6 rounded-lg text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-white text-[#00A86B]" style={{ stroke: '#00A86B' }} />
                WhatsApp Advisory
              </button>
              <button
                onClick={() => triggerIntake('call', 'Enterprise Monthly Retainer')}
                className="cursor-pointer text-xs font-semibold uppercase tracking-widest bg-transparent hover:bg-white/10 text-white border border-slate-700 py-3 px-6 rounded-lg text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#b5945b]" />
                Call Desk
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Render Contact Popups */}
      <ContactPopups
        isOpen={popupState.isOpen}
        type={popupState.type}
        contextName={popupState.contextName}
        onClose={() => setPopupState({ isOpen: false, type: null, contextName: '' })}
      />
    </section>
  );
}
