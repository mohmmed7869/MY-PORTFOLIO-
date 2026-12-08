import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Lock,
  Mail,
  Phone,
} from 'lucide-react';
import { DeveloperProfile, Language } from '../types/portfolio';
import { UI_TEXT } from '../data/translations';

interface AboutContactSectionProps {
  lang: Language;
  profile: DeveloperProfile;
  onOpenOwnerDashboard: () => void;
}

export const AboutContactSection: React.FC<AboutContactSectionProps> = ({
  lang,
  profile,
  onOpenOwnerDashboard,
}) => {
  const [copied, setCopied] = useState(false);
  const t = UI_TEXT[lang].about;

  const languagesList =
    lang === 'en' && profile.languagesEn?.length
      ? profile.languagesEn
      : profile.languages;
  const softSkillsList =
    lang === 'en' && profile.softSkillsEn?.length
      ? profile.softSkillsEn
      : profile.softSkills;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="about" className="py-14 sm:py-16 lg:py-24 bg-[#06070A]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Categorized Tech Stack + Languages + Soft Skills from CV */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <p className="text-sm font-semibold text-[#F59E0B] mb-2">
                  {t.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F4F4F5] tracking-tight text-balance mb-6">
                  {t.title}
                </h2>

                <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {profile.skills.map((group) => (
                    <div
                      key={group.group}
                      className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                    >
                      <h3 className="text-sm font-semibold text-[#F4F4F5] shrink-0">
                        {lang === 'en' ? group.groupEn || group.group : group.group}
                      </h3>
                      <p
                        className="text-sm font-mono text-[#A1A1AA] sm:text-end"
                        dir="ltr"
                      >
                        {group.items.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl border border-white/[0.08] bg-[#0D0F14]">
                  <p className="text-xs font-semibold text-[#F59E0B] mb-2">
                    {t.languagesTitle}
                  </p>
                  <p className="text-sm text-[#E4E4E7] leading-relaxed">
                    {languagesList.join(' · ')}
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-white/[0.08] bg-[#0D0F14]">
                  <p className="text-xs font-semibold text-[#F59E0B] mb-2">
                    {t.softSkillsTitle}
                  </p>
                  <p className="text-sm text-[#E4E4E7] leading-relaxed">
                    {softSkillsList.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Panel */}
            <div id="contact" className="lg:col-span-5">
              <div className="rounded-2xl border border-white/[0.1] bg-[#0D0F14] p-6 sm:p-8 h-full flex flex-col justify-between gap-7">
                <div>
                  <p className="text-sm font-semibold text-[#F59E0B] mb-2">
                    {t.contactKicker}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#F4F4F5] text-balance mb-3">
                    {t.contactTitle}
                  </h3>
                  <p className="text-sm text-[#D4D4D8] leading-relaxed">
                    {t.contactBody}
                  </p>
                </div>

                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#06070A] border border-white/[0.08]">
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
                      <span
                        className="text-sm font-mono text-[#F4F4F5] truncate"
                        dir="ltr"
                      >
                        {profile.email}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F4F4F5] bg-[#161922] hover:bg-[#F59E0B] hover:text-[#06070A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.copy}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#06070A] border border-white/[0.08] hover:border-[#F59E0B]/40 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
                      <span
                        className="text-sm font-mono tabular-nums text-[#F4F4F5] truncate"
                        dir="ltr"
                      >
                        {profile.phone}
                      </span>
                    </div>
                    <span className="text-xs text-[#71717A] shrink-0">
                      {t.directCall}
                    </span>
                  </a>

                  <a
                    href={profile.cvUrl}
                    download={profile.cvFileName}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.fullCvBtn}</span>
                  </a>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F4F4F5] bg-[#161922] border border-white/[0.12] hover:border-[#F59E0B] rounded-xl transition-colors whitespace-nowrap"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F4F4F5] bg-[#161922] border border-white/[0.12] hover:border-[#F59E0B] rounded-xl transition-colors whitespace-nowrap"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Public Footer with discreet Owner Dashboard lock */}
      <footer className="border-t border-white/[0.08] bg-[#0A0C10] py-7 sm:py-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start text-xs sm:text-sm text-[#71717A]">
          <p>
            © <span className="font-mono tabular-nums">{new Date().getFullYear()}</span>{' '}
            {lang === 'en' ? profile.englishName : `${profile.name} (${profile.englishName})`}
          </p>
          <button
            type="button"
            onClick={onOpenOwnerDashboard}
            className="inline-flex items-center gap-1.5 text-[#71717A] hover:text-[#F59E0B] transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{t.ownerDashboard}</span>
          </button>
        </div>
      </footer>
    </>
  );
};
