import React from 'react';
import { motion } from 'motion/react';
import { Gavel, UserCheck, Video, Flame, Eye, Layers } from 'lucide-react';
import { WHY_CHOOSE_US_DATA } from '../data';

// Fast Why Choose Us Icon Resolver
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Gavel,
  UserCheck,
  Video,
  Flame,
  Eye,
  Layers
};

export default function WhyChooseUs() {
  return (
    <section id="choose-us" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Operational Values
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
            Why Hundreds Choose Lex Claws
          </h2>
          <div className="w-12 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Value Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US_DATA.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Gavel;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white border border-slate-150 p-6 rounded-xl hover:border-[#b5945b]/50 shadow-sm transition-all hover:shadow-md duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-[#F5F1E6]/80 flex items-center justify-center mb-5 border border-[#b5945b]/10">
                  <IconComponent className="w-5.5 h-5.5 text-[#826639]" />
                </div>
                <h3 className="font-serif font-bold text-lg text-slate-950 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-650 font-sans leading-relaxed sm:leading-loose font-normal tracking-wide">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* High-Impact Brand Quote Footer inside Why Choose Us details */}
        <div className="mt-16 text-center max-w-2xl mx-auto border-t border-slate-200/50 pt-8">
          <p className="font-serif italic text-slate-500 text-sm">
            "Justice is not a complex mystery reserved for a privileged elite. At Lex Claws, we provide a structured, transparent route to protect what is rightfully yours."
          </p>
          <span className="block mt-2.5 text-[10px] font-mono tracking-widest text-[#826639] uppercase font-bold">Lex Claws Managing Partners</span>
        </div>

      </div>
    </section>
  );
}
