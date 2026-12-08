import React from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Award,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CertificateItem, Language } from '../types/portfolio';
import { UI_TEXT } from '../data/translations';

interface CertificatesSectionProps {
  lang: Language;
  educationTitle: string;
  educationPlace: string;
  certificates: CertificateItem[];
  onSelectCertificate: (cert: CertificateItem) => void;
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  lang,
  educationTitle,
  educationPlace,
  certificates,
  onSelectCertificate,
}) => {
  const t = UI_TEXT[lang].certificates;
  const CardArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="certificates"
      className="py-14 sm:py-16 lg:py-24 bg-[#0A0C10] border-y border-white/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (Clean Public View, zero add/edit buttons) */}
        <div className="mb-8 sm:mb-10">
          <p className="text-sm font-semibold text-[#F59E0B] mb-2">{t.kicker}</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F4F4F5] tracking-tight text-balance">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] mt-2 max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        {/* Academic Degree Highlight Row */}
        <div className="mb-8 rounded-2xl border border-[#F59E0B]/30 bg-[#0D0F14] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6 text-[#F59E0B]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#F59E0B] mb-1">
                {t.degreeBadge}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F4F5]">
                {educationTitle}
              </h3>
              <p className="text-sm text-[#A1A1AA] mt-0.5">{educationPlace}</p>
            </div>
          </div>
          <span className="font-mono text-xs text-[#E4E4E7] shrink-0" dir="ltr">
            Al-Razi University · 2026
          </span>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => {
            const title =
              lang === 'en' ? cert.titleEn || cert.title : cert.title;
            const issuer =
              lang === 'en' ? cert.issuerEn || cert.issuer : cert.issuer;
            const category =
              lang === 'en' ? cert.categoryEn || cert.category : cert.category;
            const summary =
              lang === 'en' ? cert.summaryEn || cert.summary : cert.summary;

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.38,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectCertificate(cert)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCertificate(cert);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${t.details}: ${title}`}
                className="group relative rounded-2xl border border-white/[0.08] hover:border-[#F59E0B]/40 bg-[#0D0F14] p-5 sm:p-6 transition-all duration-150 cursor-pointer flex flex-col justify-between gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                      <span className="font-semibold text-[#F59E0B]">
                        {category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{cert.issueDate}</span>
                    </div>
                    <CardArrow className="w-5 h-5 text-[#71717A] group-hover:text-[#F59E0B] shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5" />
                  </div>

                  <div className="flex items-start gap-4">
                    {cert.imageUrl ? (
                      <div className="w-14 h-14 rounded-xl overflow-hidden border border-white/[0.12] bg-[#161922] shrink-0">
                        <img
                          src={cert.imageUrl}
                          alt={title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-xl border border-white/[0.1] bg-[#12151E] flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5 text-[#F59E0B]" />
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#F4F4F5] group-hover:text-[#F59E0B] transition-colors leading-snug">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#A1A1AA] mt-1">
                        {issuer}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#D4D4D8] leading-relaxed mt-4">
                    {summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3 text-xs text-[#71717A] min-w-0">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#E4E4E7] min-w-0 truncate"
                    dir="ltr"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span className="truncate">{cert.credentialId}</span>
                  </span>
                  <span className="font-medium text-[#E4E4E7] group-hover:text-[#F59E0B] transition-colors shrink-0">
                    {t.details}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
