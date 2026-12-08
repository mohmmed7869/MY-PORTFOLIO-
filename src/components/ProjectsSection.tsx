import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  Language,
  ProjectCategoryKey,
  ProjectItem,
} from '../types/portfolio';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';

interface ProjectsSectionProps {
  lang: Language;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORY_KEYS: ProjectCategoryKey[] = [
  'all',
  'ai',
  'web',
  'backend',
  'realtime',
];

type SpotlightTab = 'architecture' | 'impact' | 'stack';

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  projects,
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryKey>('all');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [spotlightTab, setSpotlightTab] = useState<SpotlightTab>('architecture');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const t = UI_TEXT[lang].projects;
  const catLabels = CATEGORY_LABELS[lang];

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.categoryKey === activeCategory);

  const safeSpotlightIndex =
    filteredProjects.length > 0 ? spotlightIndex % filteredProjects.length : 0;
  const spotlightProject = filteredProjects[safeSpotlightIndex];

  const handleCategoryChange = (cat: ProjectCategoryKey) => {
    setActiveCategory(cat);
    setSpotlightIndex(0);
  };

  const getTitle = (p: ProjectItem) =>
    lang === 'en' ? p.titleEn || p.title : p.title;
  const getSummary = (p: ProjectItem) =>
    lang === 'en' ? p.summaryEn || p.summary : p.summary;
  const getArch = (p: ProjectItem) =>
    lang === 'en'
      ? p.architectureNotesEn || p.architectureNotes
      : p.architectureNotes;
  const getImpact = (p: ProjectItem) =>
    lang === 'en' ? p.impactMetricEn || p.impactMetric : p.impactMetric;

  const CardArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="projects" className="py-14 sm:py-16 lg:py-24 bg-[#06070A]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading (Pure Public Showcase, zero edit controls) */}
        <div className="mb-8 sm:mb-10">
          <p className="text-sm font-semibold text-[#F59E0B] mb-2">{t.kicker}</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F4F4F5] tracking-tight text-balance">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] mt-2 max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={
            lang === 'ar'
              ? 'تصفية المشاريع حسب التخصص'
              : 'Filter projects by specialty'
          }
          className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#0D0F14] border border-white/[0.08] rounded-xl mb-8 sm:mb-10 max-w-full"
        >
          {CATEGORY_KEYS.map((categoryKey) => {
            const active = activeCategory === categoryKey;
            return (
              <button
                key={categoryKey}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(categoryKey)}
                className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  active
                    ? 'bg-[#F59E0B] text-[#06070A] font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {catLabels[categoryKey]}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#0D0F14] p-12 text-center">
            <p className="font-display font-semibold text-lg text-[#F4F4F5]">
              {t.empty}
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Interactive Spotlight Case Study Stage */}
            {spotlightProject && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-white/[0.1] bg-[#0D0F14] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-6 relative bg-[#12151E] min-h-[240px] sm:min-h-[300px] lg:min-h-[400px] border-b lg:border-b-0 lg:border-e border-white/[0.08]">
                  {spotlightProject.imageUrl &&
                  !failedImages[spotlightProject.id] ? (
                    <img
                      src={spotlightProject.imageUrl}
                      alt={getTitle(spotlightProject)}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [spotlightProject.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full p-8 flex flex-col justify-between architectural-grid">
                      <div className="flex items-center justify-between text-xs font-mono text-[#71717A]">
                        <span>SYSTEM ARCHITECTURE</span>
                        <Layers className="w-5 h-5 text-[#F59E0B]" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#F59E0B] mb-2">
                          {t.modalImpact}
                        </p>
                        <p className="font-display text-xl font-bold text-[#F4F4F5]">
                          {getImpact(spotlightProject)}
                        </p>
                      </div>
                    </div>
                  )}

                  {filteredProjects.length > 1 && (
                    <div className="absolute bottom-4 start-4 flex items-center gap-2 bg-[#06070A]/90 backdrop-blur-md border border-white/[0.12] rounded-xl p-1.5">
                      <button
                        type="button"
                        aria-label={
                          lang === 'ar' ? 'المشروع السابق' : 'Previous project'
                        }
                        onClick={() =>
                          setSpotlightIndex(
                            (prev) =>
                              (prev - 1 + filteredProjects.length) %
                              filteredProjects.length
                          )
                        }
                        className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#E4E4E7] hover:bg-white/[0.08] cursor-pointer"
                      >
                        {lang === 'ar' ? (
                          <ArrowRight className="w-4 h-4" />
                        ) : (
                          <ArrowLeft className="w-4 h-4" />
                        )}
                      </button>
                      <span className="font-mono tabular-nums text-xs text-[#A1A1AA] px-2">
                        {safeSpotlightIndex + 1} / {filteredProjects.length}
                      </span>
                      <button
                        type="button"
                        aria-label={
                          lang === 'ar' ? 'المشروع التالي' : 'Next project'
                        }
                        onClick={() =>
                          setSpotlightIndex(
                            (prev) => (prev + 1) % filteredProjects.length
                          )
                        }
                        className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#E4E4E7] hover:bg-white/[0.08] cursor-pointer"
                      >
                        {lang === 'ar' ? (
                          <ArrowLeft className="w-4 h-4" />
                        ) : (
                          <ArrowRight className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6 p-5 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA] mb-3">
                      <span className="font-semibold text-[#F59E0B]">
                        {catLabels[spotlightProject.categoryKey]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {spotlightProject.year}
                      </span>
                      {spotlightProject.liveUrl && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#E4E4E7]">
                            {t.liveSiteBadge}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-xl sm:text-3xl font-bold text-[#F4F4F5] leading-snug text-balance mb-3">
                      {getTitle(spotlightProject)}
                    </h3>

                    <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed mb-6">
                      {getSummary(spotlightProject)}
                    </p>

                    <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-xl bg-[#161922] border border-white/[0.08] mb-5 w-full sm:w-fit">
                      <button
                        type="button"
                        onClick={() => setSpotlightTab('architecture')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap text-center cursor-pointer ${
                          spotlightTab === 'architecture'
                            ? 'bg-[#F59E0B] text-[#06070A] font-semibold'
                            : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                        }`}
                      >
                        {t.tabs.architecture}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpotlightTab('impact')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap text-center cursor-pointer ${
                          spotlightTab === 'impact'
                            ? 'bg-[#F59E0B] text-[#06070A] font-semibold'
                            : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                        }`}
                      >
                        {t.tabs.impact}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpotlightTab('stack')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap text-center cursor-pointer ${
                          spotlightTab === 'stack'
                            ? 'bg-[#F59E0B] text-[#06070A] font-semibold'
                            : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                        }`}
                      >
                        {t.tabs.stack}
                      </button>
                    </div>

                    <div className="p-4 rounded-xl bg-[#0A0C10] border border-white/[0.08] min-h-[88px] flex items-center">
                      {spotlightTab === 'architecture' && (
                        <p className="text-sm text-[#D4D4D8] leading-relaxed">
                          {getArch(spotlightProject)}
                        </p>
                      )}
                      {spotlightTab === 'impact' && (
                        <p className="text-sm sm:text-base font-semibold text-[#F59E0B] leading-relaxed">
                          {getImpact(spotlightProject)}
                        </p>
                      )}
                      {spotlightTab === 'stack' && (
                        <p className="text-sm font-mono text-[#E4E4E7]" dir="ltr">
                          {spotlightProject.techStack.join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      {spotlightProject.liveUrl && (
                        <a
                          href={spotlightProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors whitespace-nowrap"
                        >
                          <span>{t.visitLive}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectProject(spotlightProject)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#F4F4F5] bg-[#161922] border border-white/[0.12] hover:border-[#F59E0B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>{t.details}</span>
                        <CardArrow className="w-4 h-4" />
                      </button>
                    </div>

                    {spotlightProject.repoUrl && (
                      <a
                        href={spotlightProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-[#F59E0B]"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Bento Grid of Projects */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => {
                const hasValidImage =
                  Boolean(project.imageUrl) && !failedImages[project.id];
                const isSelected = spotlightProject?.id === project.id;
                const title = getTitle(project);
                const summary = getSummary(project);
                const impact = getImpact(project);

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index * 0.06, 0.24),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => {
                      setSpotlightIndex(index);
                      onSelectProject(project);
                    }}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty(
                        '--mx',
                        `${e.clientX - rect.left}px`
                      );
                      e.currentTarget.style.setProperty(
                        '--my',
                        `${e.clientY - rect.top}px`
                      );
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSpotlightIndex(index);
                        onSelectProject(project);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${t.details}: ${title}`}
                    className={`group relative rounded-2xl border bg-[#0D0F14] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                      isSelected
                        ? 'border-[#F59E0B]/60'
                        : 'border-white/[0.08] hover:border-white/[0.22]'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background:
                          'radial-gradient(360px circle at var(--mx, 50%) var(--my, 0%), rgba(245, 158, 11, 0.08), transparent 65%)',
                      }}
                    />
                    <div>
                      {hasValidImage ? (
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#12151E] border-b border-white/[0.08]">
                          <img
                            src={project.imageUrl}
                            alt={title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [project.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : (
                        <div className="aspect-[4/3] bg-[#10131A] border-b border-white/[0.08] p-6 flex flex-col justify-between architectural-grid">
                          <div className="flex items-center justify-between text-xs text-[#71717A] font-mono tabular-nums">
                            <span>ARCH · 0{index + 1}</span>
                            <Layers className="w-4 h-4 text-[#F59E0B]" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#F59E0B] mb-1.5">
                              {t.modalImpact}
                            </p>
                            <p className="font-display text-base font-semibold text-[#F4F4F5] leading-snug">
                              {impact}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="p-5 sm:p-6">
                        <div className="flex items-center gap-2 text-xs text-[#A1A1AA] mb-2.5">
                          <span className="font-semibold text-[#F59E0B]">
                            {catLabels[project.categoryKey]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {project.year}
                          </span>
                          {project.liveUrl && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#E4E4E7]">
                                {t.liveShort}
                              </span>
                            </>
                          )}
                        </div>

                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-lg font-bold text-[#F4F4F5] group-hover:text-[#F59E0B] transition-colors leading-snug text-balance">
                            {title}
                          </h3>
                          <CardArrow className="w-5 h-5 text-[#71717A] group-hover:text-[#F59E0B] shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5" />
                        </div>

                        <p className="text-sm text-[#A1A1AA] leading-relaxed mt-2.5 line-clamp-2">
                          {summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-4 text-xs text-[#71717A]">
                      <p className="font-mono truncate" dir="ltr">
                        {project.techStack.join(' · ')}
                      </p>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[#F59E0B] hover:underline font-medium shrink-0"
                        >
                          <span>{t.previewShort}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[#E4E4E7] font-medium shrink-0">
                          {t.exploreShort}
                        </span>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
