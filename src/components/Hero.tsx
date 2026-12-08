import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowDownRight,
  Code2,
  Command,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
} from 'lucide-react';
import { motion } from 'motion/react';
import { DeveloperProfile, Language } from '../types/portfolio';
import { UI_TEXT } from '../data/translations';
import { LiveCodeBuilderStudio } from './LiveCodeBuilderStudio';

interface HeroProps {
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
  profile: DeveloperProfile;
  projectsCount: number;
  certificatesCount: number;
  onOpenCommandPalette: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  onToggleLanguage,
  profile,
  projectsCount,
  certificatesCount,
  onOpenCommandPalette,
}) => {
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; gx: number; gy: number }>({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 30,
  });

  const t = UI_TEXT[lang].hero;

  const displayName = lang === 'en' ? profile.englishName : profile.name;
  const subName = lang === 'en' ? profile.name : profile.englishName;
  const role = lang === 'en' ? profile.roleEn || profile.role : profile.role;
  const location =
    lang === 'en' ? profile.locationEn || profile.location : profile.location;
  const headline =
    lang === 'en' ? profile.headlineEn || profile.headline : profile.headline;
  const bio = lang === 'en' ? profile.bioEn || profile.bio : profile.bio;
  const educationPlace =
    lang === 'en'
      ? profile.educationPlaceEn || profile.educationPlace
      : profile.educationPlace;

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 10;
    const rx = -(py - 0.5) * 10;
    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const resetPortraitTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 30 });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#06070A] architectural-grid pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tier 1: Editorial Identity Split + Prominent Developer Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Identity, Bilingual Switcher, Headline, Bio & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Top Utility Bar inside Hero: Role/Location Kicker + Language Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#A1A1AA]">
                <span className="font-semibold text-[#F59E0B]">{role}</span>
                <span aria-hidden="true">·</span>
                <span>{location}</span>
              </div>

              <div
                role="group"
                aria-label={lang === 'ar' ? 'تبديل اللغة' : 'Language selector'}
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0D0F14] border border-white/[0.1] shrink-0"
              >
                <Globe className="w-3.5 h-3.5 text-[#F59E0B] mx-1.5" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => onToggleLanguage('ar')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    lang === 'ar'
                      ? 'bg-[#F59E0B] text-[#06070A] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  عربي
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLanguage('en')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    lang === 'en'
                      ? 'bg-[#F59E0B] text-[#06070A] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            {/* Bold Editorial Headline */}
            <h1 className="font-display text-2xl sm:text-4xl lg:text-[3.25rem] font-bold tracking-tight text-[#F4F4F5] leading-[1.2] text-balance mb-4 sm:mb-5">
              {headline}
            </h1>

            {/* Concise Bio */}
            <p className="text-sm sm:text-base leading-[1.85] text-[#D4D4D8] max-w-2xl mb-7 sm:mb-8">
              {bio}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mb-7">
              <a
                href={profile.cvUrl}
                download={profile.cvFileName}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <Download className="w-4 h-4" />
                <span>{t.downloadCvBtn}</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#F4F4F5] bg-[#0D0F14] border border-white/[0.14] hover:border-[#F59E0B] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <span>{t.exploreBtn}</span>
                {lang === 'ar' ? (
                  <ArrowDownLeft className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
              </a>

              <button
                type="button"
                onClick={onOpenCommandPalette}
                title={t.quickCmd}
                className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-medium text-[#A1A1AA] hover:text-[#F4F4F5] bg-[#0D0F14] border border-white/[0.1] hover:border-white/[0.25] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <Command className="w-4 h-4 text-[#F59E0B]" />
                <span className="font-mono text-xs" dir="ltr">
                  Ctrl+K
                </span>
              </button>
            </div>

            {/* Social Links Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-[#D4D4D8]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#F59E0B] transition-colors shrink-0 font-medium"
              >
                <Github className="w-4 h-4 text-[#F59E0B]" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#F59E0B] transition-colors shrink-0 font-medium"
              >
                <Linkedin className="w-4 h-4 text-[#F59E0B]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 hover:text-[#F59E0B] transition-colors min-w-0 max-w-full font-medium"
              >
                <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span className="font-mono truncate" dir="ltr">
                  {profile.email}
                </span>
              </a>
            </div>
          </motion.div>

          {/* Tall, Prominent Developer Portrait Frame (Read-only for visitors) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={resetPortraitTilt}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative rounded-2xl border border-white/[0.12] bg-[#0D0F14] overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]"
            >
              {/* Subtle specular highlight tracking cursor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(245, 158, 11, 0.14), transparent 55%)`,
                }}
              />

              {/* Prominent Full-Frame Portrait */}
              <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] bg-[#12151E] overflow-hidden">
                {!imgError && profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Code2 className="w-16 h-16 text-[#F59E0B]" />
                  </div>
                )}

                {/* Subtle bottom gradient for clean integration with nameplate */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0D0F14] to-transparent"
                />
              </div>

              {/* Clean Architectural Nameplate Footer */}
              <div className="relative z-10 px-5 sm:px-6 py-4 bg-[#0D0F14] border-t border-white/[0.08] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-display text-base sm:text-lg font-bold text-[#F4F4F5] truncate">
                    {displayName}
                  </p>
                  <p className="text-xs text-[#A1A1AA] truncate mt-0.5">
                    {t.portraitBadge} · {educationPlace}
                  </p>
                </div>
                <span
                  className="font-mono text-xs font-semibold text-[#F59E0B] shrink-0"
                  dir="ltr"
                >
                  {subName}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-2xl bg-[#0D0F14] overflow-hidden">
          <div className="p-4 sm:p-6 border-b lg:border-b-0 border-e border-white/[0.08]">
            <div className="font-mono tabular-nums text-xl sm:text-3xl font-bold text-[#F59E0B]">
              {profile.experienceYears}
            </div>
            <div className="text-xs sm:text-sm text-[#A1A1AA] mt-1.5 leading-snug">
              {t.stats.gradLabel}
            </div>
          </div>

          <div className="p-4 sm:p-6 border-b lg:border-b-0 lg:border-e border-white/[0.08]">
            <div className="font-mono tabular-nums text-xl sm:text-3xl font-bold text-[#F4F4F5]">
              {projectsCount}
            </div>
            <div className="text-xs sm:text-sm text-[#A1A1AA] mt-1.5 leading-snug">
              {t.stats.projectsLabel}
            </div>
          </div>

          <div className="p-4 sm:p-6 border-e border-white/[0.08]">
            <div className="font-mono tabular-nums text-xl sm:text-3xl font-bold text-[#F4F4F5]">
              {certificatesCount}
            </div>
            <div className="text-xs sm:text-sm text-[#A1A1AA] mt-1.5 leading-snug">
              {t.stats.certsLabel}
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <div className="font-mono tabular-nums text-xl sm:text-3xl font-bold text-[#F4F4F5]">
              AI + Web
            </div>
            <div className="text-xs sm:text-sm text-[#A1A1AA] mt-1.5 leading-snug">
              {t.stats.focusLabel}
            </div>
          </div>
        </div>

        {/* Live Prompt-to-Code Interactive Playground */}
        <div className="mt-8 sm:mt-10">
          <LiveCodeBuilderStudio lang={lang} />
        </div>
      </div>
    </section>
  );
};
