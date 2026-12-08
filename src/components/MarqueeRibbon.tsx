import React from 'react';
import { Language } from '../types/portfolio';
import { UI_TEXT } from '../data/translations';

interface MarqueeRibbonProps {
  lang: Language;
}

export const MarqueeRibbon: React.FC<MarqueeRibbonProps> = ({ lang }) => {
  const items = UI_TEXT[lang].marquee;
  const trackClass = lang === 'ar' ? 'animate-marquee-rtl' : 'animate-marquee-ltr';

  return (
    <div
      aria-hidden="true"
      className="border-y border-white/[0.08] bg-[#0A0C10] py-3.5 overflow-hidden select-none"
    >
      <div
        className={`${trackClass} items-center gap-8 text-xs sm:text-sm font-medium text-[#A1A1AA]`}
      >
        {[...items, ...items, ...items].map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-[#F59E0B]/70">·</span>
          </span>
        ))}
      </div>
    </div>
  );
};
