import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Bot, X, Send, Phone, Scale, HelpCircle } from 'lucide-react';
import { BRAND_INFO } from '../data';

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  time: string;
}

export default function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: 'Greetings. I am your Lex Claws legal-tech assistant. How can I assist you with your company formation, brand protections, or court case questions today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest chats
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const toggleAssistant = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || loading) return;

    const userText = inputVal.trim();
    setInputVal('');
    setLoading(true);

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. Append User Message
    setMessages(prev => [...prev, { sender: 'user', text: userText, time: currentTime }]);

    try {
      // Call local server-side Gemini helper route or fallback to smart heuristics if not configured
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText })
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [...prev, {
          sender: 'bot',
          text: data.reply || 'Apologies, I encountered a brief dispatch error. Please connect to our senior counsel on WhatsApp.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      } else {
        throw new Error('Fallback required');
      }
    } catch (err) {
      // Heuristics fallback (robust diagnostic engine)
      setTimeout(() => {
        let reply = "Thank you for sharing. Under Section 126 of the Indian Evidence Act, your legal queries are strictly confidential. Our senior advocates can draft and file pleadings in trial courts, respond to trademark objections, or initiate mediation. Would you like to connect to an attorney directly on WhatsApp or phone?";
        
        const lower = userText.toLowerCase();
        if (lower.includes('trademark') || lower.includes('tm') || lower.includes('brand')) {
          reply = "For Trademark Registration: We conduct comprehensive registry searches, draft responses to registry objections under Section 9/11 within 30 days, and file brand application briefs. Click our WhatsApp link to submit your TM credentials!";
        } else if (lower.includes('cheating') || lower.includes('420') || lower.includes('fraud')) {
          reply = "Section 420 (Cheating) under IPC is a Cognizable and Non-Bailable offense triable by a Magistrate of the First Class. We advise immediately tabulating transaction ledger balances to establish a civil defense. Would you like to consult our trial panel?";
        } else if (lower.includes('divorce') || lower.includes('wife') || lower.includes('husband') || lower.includes('family')) {
          reply = "For Family Disputes & Divorce: We assist with Mutual Consent Divorce (HMA Section 13B) and Contested Petitions (including Cruelty or Desertion). Let's coordinate a private, confidential consult via WhatsApp.";
        } else if (lower.includes('terminate') || lower.includes('job') || lower.includes('fired')) {
          reply = "For Employment Disputes: Under Shops & Establishments Act or Industrial Disputes Act, you are entitled to mandatory notice period compensation or a domestic inquiry. Our advocates can issue a formal Legal Notice to your employer.";
        } else if (lower.includes('freeze') || lower.includes('bank') || lower.includes('account')) {
          reply = "For Frozen Bank Accounts: debit freezes are often initiated by Cyber Cells under CrPC Section 102. We assist in contacting investigating officers, submitting transaction ledgers, and securing official NOCs. Connect to our dispatch desk via WhatsApp!";
        }

        setMessages(prev => [...prev, {
          sender: 'bot',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      }, 750);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3.5 font-sans">
      
      {/* Interactive Chat Assistant Slide-Over Widget */}
      {isOpen && (
        <div className="w-80 sm:w-96 h-[460px] bg-white rounded-3xl border border-slate-150 shadow-2xl flex flex-col justify-between overflow-hidden mb-2">
          {/* Header */}
          <div className="bg-slate-950 text-white p-4 flex items-center justify-between border-b border-[#b5945b]/30">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full border border-[#b5945b]/30 flex items-center justify-center bg-slate-900">
                <Bot className="w-5 h-5 text-[#b5945b]" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm tracking-wide leading-tight">Virtual Legal Bot</h4>
                <span className="text-[9px] font-mono uppercase tracking-wider text-emerald-400 block font-semibold">
                  ● Online • AI-Assisted
                </span>
              </div>
            </div>
            
            <button
              onClick={toggleAssistant}
              className="p-1 text-slate-400 hover:text-white rounded-full hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-[#FCFAF6] space-y-3.5">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex flex-col max-w-[82%] ${
                  m.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                }`}
              >
                <div
                  className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-slate-900 text-white rounded-br-none'
                      : 'bg-white border border-slate-150 text-slate-800 rounded-bl-none font-serif shadow-sm'
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[9px] font-mono text-slate-400 mt-1 uppercase font-bold">{m.time}</span>
              </div>
            ))}
            {loading && (
              <div className="flex flex-col max-w-[82%] mr-auto items-start">
                <div className="bg-white border border-slate-150 p-3 rounded-2xl rounded-bl-none flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#826639] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#826639] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#826639] animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick links row inside chat */}
          <div className="bg-slate-50 border-t border-slate-100 py-2 px-3 flex flex-wrap gap-1.5">
            <button 
              onClick={() => { setInputVal('Bank account frozen help'); }} 
              className="cursor-pointer text-[10px] font-sans font-bold bg-white hover:bg-slate-100 text-[#826639] border border-slate-200/80 rounded-lg px-2.5 py-1"
            >
              #AccountFreeze
            </button>
            <button 
              onClick={() => { setInputVal('Trademark objection'); }} 
              className="cursor-pointer text-[10px] font-sans font-bold bg-white hover:bg-slate-100 text-[#826639] border border-slate-200/80 rounded-lg px-2.5 py-1"
            >
              #Trademark
            </button>
            <button 
              onClick={() => { setInputVal('HMA 498A cruelty'); }} 
              className="cursor-pointer text-[10px] font-sans font-bold bg-white hover:bg-slate-100 text-[#826639] border border-slate-200/80 rounded-lg px-2.5 py-1"
            >
              #IPCSection
            </button>
          </div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="bg-white p-3 border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              required
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask a legal or statutory query..."
              className="flex-1 text-xs border border-slate-200 hover:border-slate-350 focus:border-[#826639] rounded-xl px-3.5 py-2.5 outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer shrink-0 w-9 h-9 rounded-xl bg-slate-900 hover:bg-[#826639] text-white flex items-center justify-center transition-colors shadow-md disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Trigger Buttons Row */}
      <div className="flex flex-row gap-3">
        
        {/* BUTTON 2: PHONE BOT / AI ASSISTANT FAB */}
        <button
          onClick={toggleAssistant}
          className={`group cursor-pointer p-4 rounded-full text-white flex items-center justify-center shadow-2xl transition-all duration-300 relative border border-[#b5945b]/30 ${
            isOpen ? 'bg-slate-800 scale-95' : 'bg-slate-950 hover:bg-[#826639] animate-pulse hover:animate-none'
          }`}
          aria-label="Toggle legal assistant"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6 text-[#b5945b]" />}
          
          {/* Tooltip */}
          {!isOpen && (
            <span className="absolute right-14 bg-slate-900 text-white font-sans text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none border border-slate-800">
              Virtual Assistant Help
            </span>
          )}
        </button>

        {/* BUTTON 1: WHATSAPP FAB */}
        <a
          href={BRAND_INFO.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group cursor-pointer p-4 rounded-full bg-[#00A86B] hover:bg-[#00965E] text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105"
          aria-label="Connect on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-white text-[#00A86B]" style={{ stroke: '#00A86B' }} />
          
          {/* Tooltip */}
          <span className="absolute right-14 bg-slate-900 text-white font-sans text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none border border-slate-800">
            WhatsApp Counsel
          </span>
        </a>

      </div>
    </div>
  );
}
