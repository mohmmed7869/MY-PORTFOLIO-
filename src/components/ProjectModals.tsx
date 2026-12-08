import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, ImagePlus, X } from 'lucide-react';
import {
  Language,
  ProjectCategoryKey,
  ProjectItem,
} from '../types/portfolio';
import { CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { compressImageFile } from '../utils/imageHelpers';

interface ProjectDetailModalProps {
  lang: Language;
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  lang,
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const t = UI_TEXT[lang].projects;
  const catLabel = CATEGORY_LABELS[lang][project.categoryKey];
  const title = lang === 'en' ? project.titleEn || project.title : project.title;
  const summary =
    lang === 'en' ? project.summaryEn || project.summary : project.summary;
  const arch =
    lang === 'en'
      ? project.architectureNotesEn || project.architectureNotes
      : project.architectureNotes;
  const impact =
    lang === 'en'
      ? project.impactMetricEn || project.impactMetric
      : project.impactMetric;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0F14] border border-white/[0.12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-[#0A0C10] border-b border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
            <span className="font-semibold text-[#F59E0B]">{catLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق نافذة المشروع' : 'Close project modal'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          {project.imageUrl && (
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-white/[0.08] bg-[#12151E]">
              <img
                src={project.imageUrl}
                alt={title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-bold text-[#F4F4F5] text-balance"
            >
              {title}
            </h3>
            <p className="text-base text-[#D4D4D8] leading-relaxed mt-3">
              {summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-[#06070A] border border-white/[0.08]">
              <p className="text-xs font-semibold text-[#F59E0B] mb-2">
                {t.modalArch}
              </p>
              <p className="text-sm text-[#D4D4D8] leading-relaxed">{arch}</p>
            </div>
            <div className="p-5 rounded-xl bg-[#06070A] border border-white/[0.08]">
              <p className="text-xs font-semibold text-[#F59E0B] mb-2">
                {t.modalImpact}
              </p>
              <p className="text-sm font-medium text-[#F4F4F5] leading-relaxed">
                {impact}
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.08]">
            <p className="text-xs text-[#71717A] mb-1.5">{t.modalTech}</p>
            <p className="text-sm font-mono text-[#E4E4E7]" dir="ltr">
              {project.techStack.join(' · ')}
            </p>
          </div>

          {(project.liveUrl || project.repoUrl) && (
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl transition-colors"
                >
                  <span>{t.visitLive}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F4F4F5] bg-[#161922] border border-white/[0.12] hover:border-[#F59E0B] rounded-xl transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>{t.modalRepo}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface ProjectFormModalProps {
  isOpen: boolean;
  editingProject?: ProjectItem | null;
  onClose: () => void;
  onSave: (project: Omit<ProjectItem, 'id'>, existingId?: string) => void;
}

const PROJECT_CATEGORY_KEYS: Exclude<ProjectCategoryKey, 'all'>[] = [
  'ai',
  'web',
  'backend',
  'realtime',
];

export const ProjectFormModal: React.FC<ProjectFormModalProps> = ({
  isOpen,
  editingProject,
  onClose,
  onSave,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [categoryKey, setCategoryKey] =
    useState<Exclude<ProjectCategoryKey, 'all'>>('web');
  const [year, setYear] = useState('2026');
  const [summary, setSummary] = useState('');
  const [summaryEn, setSummaryEn] = useState('');
  const [architectureNotes, setArchitectureNotes] = useState('');
  const [impactMetric, setImpactMetric] = useState('');
  const [techText, setTechText] = useState('React.js, TypeScript, Node.js');
  const [liveUrl, setLiveUrl] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [featured, setFeatured] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTitle(editingProject?.title ?? '');
    setTitleEn(editingProject?.titleEn ?? '');
    setCategoryKey(editingProject?.categoryKey ?? 'web');
    setYear(editingProject?.year ?? String(new Date().getFullYear()));
    setSummary(editingProject?.summary ?? '');
    setSummaryEn(editingProject?.summaryEn ?? '');
    setArchitectureNotes(editingProject?.architectureNotes ?? '');
    setImpactMetric(editingProject?.impactMetric ?? '');
    setTechText(
      editingProject?.techStack?.join(', ') ?? 'React.js, TypeScript, Node.js'
    );
    setLiveUrl(editingProject?.liveUrl ?? '');
    setRepoUrl(editingProject?.repoUrl ?? 'https://github.com/mohmmed7869');
    setImageUrl(editingProject?.imageUrl);
    setFeatured(Boolean(editingProject?.featured));
    setError(null);
  }, [isOpen, editingProject]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleImageUpload = async (file?: File) => {
    if (!file) return;
    setError(null);
    try {
      const compressed = await compressImageFile(file, 1100, 0.82);
      setImageUrl(compressed);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'تعذّر معالجة صورة المشروع.'
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      setError('يرجى إدخال عنوان المشروع والوصف المختصر.');
      return;
    }

    const techStack = techText
      .split(/[,،]/)
      .map((s) => s.trim())
      .filter(Boolean);

    onSave(
      {
        title: title.trim(),
        titleEn: titleEn.trim() || undefined,
        categoryKey,
        year: year.trim() || String(new Date().getFullYear()),
        summary: summary.trim(),
        summaryEn: summaryEn.trim() || undefined,
        architectureNotes:
          architectureNotes.trim() ||
          'بنية هندسية حديثة تركز على سرعة الأداء وتجربة المستخدم.',
        architectureNotesEn: editingProject?.architectureNotesEn,
        impactMetric:
          impactMetric.trim() || 'نظام متكامل منشور في بيئة الإنتاج',
        impactMetricEn: editingProject?.impactMetricEn,
        techStack: techStack.length > 0 ? techStack : ['React.js'],
        imageUrl,
        liveUrl: liveUrl.trim() || undefined,
        repoUrl: repoUrl.trim() || undefined,
        featured,
      },
      editingProject?.id
    );
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0F14] border border-white/[0.12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-6 py-4 bg-[#0A0C10] border-b border-white/[0.08]">
          <h3
            id="add-project-title"
            className="font-display text-lg font-bold text-[#F4F4F5]"
          >
            {editingProject ? 'تعديل المشروع' : 'إضافة مشروع جديد'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
          {error && (
            <p
              role="alert"
              className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-lg"
            >
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                اسم المشروع (عربي) *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                Project Title (English)
              </label>
              <input
                type="text"
                dir="ltr"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                التصنيف
              </label>
              <select
                value={categoryKey}
                onChange={(e) =>
                  setCategoryKey(
                    e.target.value as Exclude<ProjectCategoryKey, 'all'>
                  )
                }
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              >
                {PROJECT_CATEGORY_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {CATEGORY_LABELS.ar[key]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                سنة التنفيذ
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                dir="ltr"
                className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                وصف المشروع (عربي) *
              </label>
              <textarea
                rows={3}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                Project Summary (English)
              </label>
              <textarea
                rows={3}
                dir="ltr"
                value={summaryEn}
                onChange={(e) => setSummaryEn(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                البنية والتنفيذ
              </label>
              <textarea
                rows={3}
                value={architectureNotes}
                onChange={(e) => setArchitectureNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                النتيجة والأثر
              </label>
              <textarea
                rows={3}
                value={impactMetric}
                onChange={(e) => setImpactMetric(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
              التقنيات المستخدمة (افصل بينها بفاصلة)
            </label>
            <input
              type="text"
              value={techText}
              onChange={(e) => setTechText(e.target.value)}
              dir="ltr"
              className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                رابط الموقع الحي
              </label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                dir="ltr"
                placeholder="https://..."
                className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                رابط GitHub
              </label>
              <input
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                dir="ltr"
                placeholder="https://github.com/..."
                className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
              صورة المشروع
            </label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F4F4F5] bg-[#161922] border border-white/[0.12] hover:border-[#F59E0B] rounded-lg cursor-pointer"
              >
                <ImagePlus className="w-4 h-4 text-[#F59E0B]" />
                <span>{imageUrl ? 'تغيير الصورة' : 'رفع صورة للمشروع'}</span>
              </button>
              {imageUrl && (
                <button
                  type="button"
                  onClick={() => setImageUrl(undefined)}
                  className="text-xs text-red-400 hover:underline cursor-pointer"
                >
                  إزالة الصورة
                </button>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  void handleImageUpload(file);
                  e.target.value = '';
                }}
              />
            </div>
            {imageUrl && (
              <div className="mt-3 w-48 aspect-[4/3] rounded-lg overflow-hidden border border-white/[0.1]">
                <img
                  src={imageUrl}
                  alt="معاينة صورة المشروع"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-[#A1A1AA] hover:text-[#F4F4F5] rounded-lg cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl transition-colors cursor-pointer"
            >
              {editingProject ? 'حفظ التعديلات' : 'إضافة المشروع'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
