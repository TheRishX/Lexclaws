import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Sparkles,
  HelpCircle,
  CheckCircle,
  ClipboardCheck,
  Send
} from 'lucide-react';
import { FAQS_DATA, BRAND_INFO } from '../data';

export default function ContactSection() {
  // Consultation Builder States
  const [category, setCategory] = useState('General Consultation');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState('Medium');
  const [copiedDraft, setCopiedDraft] = useState(false);

  // Accordion FAQ states
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  // Formatted Message Draft
  const getFormattedDraft = () => {
    return `[LEX CLAWS LEGAL INTAKE]
Category: ${category}
Urgency Level: ${urgency}
Brief Concern: ${description || 'N/A - Seeking direct support.'}
Intake Channel: Web Assistant Draft
Location Reference: Delhi Region/Other`;
  };

  const getWhatsAppIntakeLink = () => {
    return `https://wa.me/919999714349?text=${encodeURIComponent(getFormattedDraft())}`;
  };

  const getMailIntakeLink = () => {
    return `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(`Legal Consultation intake: ${category}`)}&body=${encodeURIComponent(getFormattedDraft())}`;
  };

  const handleCopyDraft = () => {
    navigator.clipboard.writeText(getFormattedDraft());
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2000);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Inquire Confidential
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
            Seamless Communication Options
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-lg mx-auto">
            In compliance with client convenience directives, we have omitted static mock intake forms. Complete your draft outline below or click direct hyperlinks to consult team advocates.
          </p>
          <div className="w-12 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Contact info cards row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {/* Card 1: Call option */}
          <div className="bg-white border border-slate-150 p-6 rounded-xl flex flex-col justify-between shadow-sm hover:border-[#b5945b]/30 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F5F1E6]/80 flex items-center justify-center text-[#826639]">
                <Phone className="w-5 h-5 text-[#826639]" />
              </div>
              <h4 className="font-serif font-bold text-slate-900 text-sm">Call Team Advocates</h4>
              <p className="text-xs text-slate-500 font-sans font-light">Speak directly with general counsel during business hours.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100">
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="text-xs font-sans font-bold text-[#826639] hover:underline uppercase tracking-wider block"
              >
                +91 99997 14349
              </a>
            </div>
          </div>

          {/* Card 2: WhatsApp option */}
          <div className="bg-white border border-slate-150 p-6 rounded-xl flex flex-col justify-between shadow-sm hover:border-[#b5945b]/30 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-emerald-600" />
              </div>
              <h4 className="font-serif font-bold text-slate-900 text-sm">WhatsApp Consultation</h4>
              <p className="text-xs text-slate-500 font-sans font-light">Send quick case briefs or schedule next video slots instantly.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100">
              <a
                href={BRAND_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-sans font-bold text-emerald-600 hover:underline uppercase tracking-wider block"
              >
                Open Counsel Chat
              </a>
            </div>
          </div>

          {/* Card 3: Mail option */}
          <div className="bg-white border border-slate-150 p-6 rounded-xl flex flex-col justify-between shadow-sm hover:border-[#b5945b]/30 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                <Mail className="w-5 h-5 text-red-505" />
              </div>
              <h4 className="font-serif font-bold text-slate-900 text-sm">Email Case Briefs</h4>
              <p className="text-xs text-slate-500 font-sans font-light">Send multi-page files, court summons, or contract documents.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="text-xs font-sans font-bold text-[#826639] hover:underline uppercase tracking-wider block"
              >
                info@lexclaws.com
              </a>
            </div>
          </div>

          {/* Card 4: Location option */}
          <div className="bg-white border border-slate-150 p-6 rounded-xl flex flex-col justify-between shadow-sm hover:border-[#b5945b]/30 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F5F1E6]/80 flex items-center justify-center text-[#826639]">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-slate-900 text-sm">Headquarters Timings</h4>
              <p className="text-xs text-slate-500 font-sans font-light">New Delhi, Delhi, India. Operating Monday to Saturday: 10:00 AM – 7:00 PM.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Counsel active</span>
            </div>
          </div>
        </div>

        {/* Bento Grid: Left Column: FAQs, Right Column: The interactive message generator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: FAQ Accordion */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-5 h-5 text-[#826639]" />
              <h3 className="font-serif font-bold text-xl text-slate-900">Frequently Asked Questions</h3>
            </div>

            <div className="space-y-3.5">
              {FAQS_DATA.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="border border-slate-150 rounded-xl bg-white overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full text-left p-4 flex items-center justify-between gap-3 font-sans font-semibold text-slate-800 text-sm hover:text-slate-950 hover:bg-slate-50 cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-[#826639] shrink-0 rotate-180 transition-transform" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 transition-transform" />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="p-4 pt-1 border-t border-slate-100 text-slate-600 font-sans text-xs leading-relaxed font-light">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Custom Message Builder Tool */}
          <div className="lg:col-span-7 bg-[#F5F1E6]/30 border border-[#b5945b]/20 p-6 sm:p-8 rounded-2xl shadow-sm space-y-6">
            <div className="space-y-1.5 pb-4 border-b border-[#b5945b]/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4.5 h-4.5 text-[#826639] animate-pulse" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#826639] font-bold">LEX CLIENT HELPER</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-slate-900">Consultation Drafting Assistant</h3>
              <p className="text-xs text-slate-500 font-sans font-light">
                Prepare a clear description of your matter. This builder compiles it into a neat memo, avoiding manual typing and speeding up review times by advocates.
              </p>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Field of Inquiry Dropdown */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono text-slate-600 uppercase tracking-widest font-semibold">
                    Practice Sphere
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-xs font-sans px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg font-light text-slate-700 outline-none focus:border-[#b5945b]"
                  >
                    <option value="General Legal Strategy">General Legal Strategy</option>
                    <option value="Criminal Defense (Bails/FIRs)">Criminal Defense (Bails/FIRs)</option>
                    <option value="Family Law (Divorce/Custody)">Family Law (Divorce/Custody)</option>
                    <option value="Civil Dispute (Property/Land)">Civil Dispute (Property/Land)</option>
                    <option value="Cybercrime or Digital Bank lock">Cybercrime or Digital Bank lock</option>
                    <option value="Trademark / Brand IP Search">Trademark / Brand IP Registration</option>
                    <option value="Section 138 Cheque Bounce">Section 138 Cheque Bounce</option>
                    <option value="Contract Drafting Review">Contract Drafting Review</option>
                  </select>
                </div>

                {/* Urgency Factor */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono text-slate-600 uppercase tracking-widest font-semibold">
                    Intake Urgency
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Routine', 'Medium', 'Critical'].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setUrgency(level)}
                        className={`cursor-pointer text-[10px] uppercase font-semibold py-2.5 px-1.5 rounded-lg border text-center font-sans tracking-wide transition-colors ${
                          urgency === level
                            ? level === 'Critical'
                              ? 'bg-red-50 border-red-500 text-red-700 font-bold'
                              : 'bg-[#F5F1E6] border-[#b5945b] text-[#826639]'
                            : 'bg-white border-slate-200 text-slate-500 hover:border-[#b5945b]'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Matter Description Text */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono text-slate-600 uppercase tracking-widest font-semibold">
                  matter description (Optional Case details)
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g., Cheque drafted on Dec 2025 returned dishonored with memo 'Insufficient Funds'. Requesting Section 138 Statutory Notice drafting..."
                  className="w-full text-xs font-sans p-3.5 bg-white border border-slate-200 rounded-lg font-light text-slate-700 outline-none focus:border-[#b5945b] focus:ring-1 focus:ring-[#b5945b]/20"
                />
              </div>
            </div>

            {/* Generated Output Preview */}
            <div className="bg-slate-900 text-slate-100 rounded-xl p-4.5 space-y-2.5 relative">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono tracking-widest text-[#b5945b] uppercase font-bold">Structured Message Preview</span>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="cursor-pointer text-[10px] font-mono bg-white/10 hover:bg-white/20 text-slate-300 py-1 px-2.5 rounded transition-colors flex items-center gap-1 hover:text-white"
                >
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  <span>{copiedDraft ? 'Copied!' : 'Copy Draft'}</span>
                </button>
              </div>

              <pre className="font-mono text-[10.5px] whitespace-pre-wrap leading-relaxed text-slate-300 break-words max-h-36 overflow-y-auto bg-black/30 p-2.5 rounded-lg select-all">
                {getFormattedDraft()}
              </pre>
            </div>

            {/* Direct Redirect Action Hyperlinks */}
            <div className="space-y-3 pt-3">
              <p className="text-[10px] text-center text-slate-500 font-sans">
                🛡️ Click below to redirect with your custom compiled draft message:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={getWhatsAppIntakeLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer bg-slate-950 hover:bg-emerald-600 border border-slate-800 text-white font-sans font-bold uppercase tracking-wider text-xs py-3.5 px-4 rounded text-center transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-[#121212]" />
                  <span>Consult via WhatsApp</span>
                </a>

                <a
                  href={getMailIntakeLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer bg-[#b5945b] hover:bg-[#826639] text-white font-sans font-bold uppercase tracking-wider text-xs py-3.5 px-4 rounded text-center transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Consult via Email</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
