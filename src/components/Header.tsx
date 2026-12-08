import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { Language } from '../types/portfolio';
import { UI_TEXT } from '../data/translations';

interface HeaderProps {
  lang: Language;
  developerName: string;
  cvUrl: string;
  cvFileName: string;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  developerName,
  cvUrl,
  cvFileName,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_TEXT[lang].nav;

  const navItems = [
    { href: '#projects', label: t.projects },
    { href: '#certificates', label: t.certificates },
    { href: '#about', label: t.skills },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#06070A]/90 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F4F4F5] whitespace-nowrap truncate max-w-[210px] sm:max-w-none shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-sm"
        >
          {developerName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#F4F4F5] hover:underline underline-offset-8 decoration-[#F59E0B] decoration-2 transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA (Download CV) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={cvUrl}
            download={cvFileName}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <Download className="w-4 h-4" />
            <span>{t.downloadCv}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? lang === 'ar'
                  ? 'إغلاق القائمة'
                  : 'Close menu'
                : lang === 'ar'
                  ? 'فتح القائمة'
                  : 'Open menu'
            }
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/[0.12] bg-[#0D0F14] text-[#F4F4F5] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0A0C10] px-4 sm:px-6 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#D4D4D8] hover:text-[#F59E0B]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={cvUrl}
            download={cvFileName}
            onClick={() => setMobileOpen(false)}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg"
          >
            <Download className="w-4 h-4" />
            <span>{t.downloadCv}</span>
          </a>
        </div>
      )}
    </header>
  );
};
