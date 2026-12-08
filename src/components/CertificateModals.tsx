import React, { useEffect, useRef, useState } from 'react';
import { Award, ExternalLink, ImagePlus, ShieldCheck, X } from 'lucide-react';
import { CertificateItem, Language } from '../types/portfolio';
import { UI_TEXT } from '../data/translations';
import { compressImageFile } from '../utils/imageHelpers';

interface CertificateDetailModalProps {
  lang: Language;
  certificate: CertificateItem | null;
  onClose: () => void;
}

export const CertificateDetailModal: React.FC<CertificateDetailModalProps> = ({
  lang,
  certificate,
  onClose,
}) => {
  useEffect(() => {
    if (!certificate) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const t = UI_TEXT[lang].certificates;
  const title =
    lang === 'en' ? certificate.titleEn || certificate.title : certificate.title;
  const issuer =
    lang === 'en'
      ? certificate.issuerEn || certificate.issuer
      : certificate.issuer;
  const category =
    lang === 'en'
      ? certificate.categoryEn || certificate.category
      : certificate.category;
  const summary =
    lang === 'en'
      ? certificate.summaryEn || certificate.summary
      : certificate.summary;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0F14] border border-white/[0.12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-[#0A0C10] border-b border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
            <span className="font-semibold text-[#F59E0B]">{category}</span>
            <span aria-hidden="true">·</span>
            <span>{certificate.issueDate}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={
              lang === 'ar' ? 'إغلاق نافذة الشهادة' : 'Close certificate modal'
            }
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          {certificate.imageUrl ? (
            <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-[#12151E]">
              <img
                src={certificate.imageUrl}
                alt={title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[340px] object-contain mx-auto"
              />
            </div>
          ) : (
            <div className="p-6 rounded-xl border border-white/[0.08] bg-[#06070A] flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center shrink-0">
                <Award className="w-7 h-7 text-[#F59E0B]" />
              </div>
              <div>
                <p className="text-xs text-[#71717A]">{t.issuerLabel}</p>
                <p className="font-display font-semibold text-base text-[#F4F4F5]">
                  {issuer}
                </p>
              </div>
            </div>
          )}

          <div>
            <h3
              id="cert-modal-title"
              className="font-display text-2xl font-bold text-[#F4F4F5] text-balance"
            >
              {title}
            </h3>
            <p className="text-sm font-medium text-[#A1A1AA] mt-1">{issuer}</p>
            <p className="text-base text-[#D4D4D8] leading-relaxed mt-4">
              {summary}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#06070A] border border-white/[0.08] flex items-center justify-between gap-4">
            <span className="text-xs text-[#A1A1AA]">{t.credentialLabel}</span>
            <span
              className="inline-flex items-center gap-1.5 text-sm font-mono tabular-nums font-medium text-[#F4F4F5]"
              dir="ltr"
            >
              <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
              {certificate.credentialId}
            </span>
          </div>

          {certificate.verifyUrl && (
            <div className="pt-4 border-t border-white/[0.08]">
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl transition-colors"
              >
                <span>{t.verifyBtn}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface CertificateFormModalProps {
  isOpen: boolean;
  editingCert?: CertificateItem | null;
  onClose: () => void;
  onSave: (cert: Omit<CertificateItem, 'id'>, existingId?: string) => void;
}

export const CertificateFormModal: React.FC<CertificateFormModalProps> = ({
  isOpen,
  editingCert,
  onClose,
  onSave,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issuerEn, setIssuerEn] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [category, setCategory] = useState('الذكاء الاصطناعي');
  const [verifyUrl, setVerifyUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTitle(editingCert?.title ?? '');
    setTitleEn(editingCert?.titleEn ?? '');
    setIssuer(editingCert?.issuer ?? '');
    setIssuerEn(editingCert?.issuerEn ?? '');
    setIssueDate(editingCert?.issueDate ?? '2026');
    setCredentialId(editingCert?.credentialId ?? '');
    setCategory(editingCert?.category ?? 'تطوير البرمجيات');
    setVerifyUrl(editingCert?.verifyUrl ?? '');
    setSummary(editingCert?.summary ?? '');
    setImageUrl(editingCert?.imageUrl);
    setError(null);
  }, [isOpen, editingCert]);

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
      const compressed = await compressImageFile(file, 1100, 0.85);
      setImageUrl(compressed);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'تعذّر معالجة صورة الشهادة.'
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim()) {
      setError('يرجى كتابة اسم الشهادة والجهة المانحة.');
      return;
    }

    onSave(
      {
        title: title.trim(),
        titleEn: titleEn.trim() || undefined,
        issuer: issuer.trim(),
        issuerEn: issuerEn.trim() || undefined,
        issueDate: issueDate.trim() || '2026',
        credentialId:
          credentialId.trim() || `CERT-${Date.now().toString().slice(-6)}`,
        category: category.trim() || 'شهادة مهنية',
        categoryEn: editingCert?.categoryEn,
        verifyUrl: verifyUrl.trim() || undefined,
        summary:
          summary.trim() ||
          'شهادة مهنية متخصصة توثق الكفاءة العملية في المسار الهندسي.',
        summaryEn: editingCert?.summaryEn,
        imageUrl,
      },
      editingCert?.id
    );
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-cert-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0F14] border border-white/[0.12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-6 py-4 bg-[#0A0C10] border-b border-white/[0.08]">
          <h3
            id="add-cert-title"
            className="font-display text-lg font-bold text-[#F4F4F5]"
          >
            {editingCert ? 'تعديل الشهادة' : 'إضافة شهادة مهنية'}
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

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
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
                اسم الشهادة (عربي) *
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
                Certificate Title (English)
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
                الجهة المانحة *
              </label>
              <input
                type="text"
                required
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                Issuer (English)
              </label>
              <input
                type="text"
                dir="ltr"
                value={issuerEn}
                onChange={(e) => setIssuerEn(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                التخصص
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                تاريخ الإصدار
              </label>
              <input
                type="text"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
                رقم الاعتماد
              </label>
              <input
                type="text"
                value={credentialId}
                onChange={(e) => setCredentialId(e.target.value)}
                dir="ltr"
                className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
              رابط التحقق (اختياري)
            </label>
            <input
              type="url"
              value={verifyUrl}
              onChange={(e) => setVerifyUrl(e.target.value)}
              dir="ltr"
              placeholder="https://..."
              className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
              ملخص المهارات المكتسبة
            </label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#D4D4D8] mb-1.5">
              صورة الشهادة (اختياري)
            </label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F4F4F5] bg-[#161922] border border-white/[0.12] hover:border-[#F59E0B] rounded-lg cursor-pointer"
              >
                <ImagePlus className="w-4 h-4 text-[#F59E0B]" />
                <span>{imageUrl ? 'تغيير الصورة' : 'إرفاق صورة الشهادة'}</span>
              </button>
              {imageUrl && (
                <button
                  type="button"
                  onClick={() => setImageUrl(undefined)}
                  className="text-xs text-red-400 hover:underline cursor-pointer"
                >
                  إزالة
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
              <div className="mt-3 w-44 aspect-[4/3] rounded-lg overflow-hidden border border-white/[0.1]">
                <img
                  src={imageUrl}
                  alt="معاينة الشهادة"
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
              {editingCert ? 'حفظ التعديلات' : 'إضافة الشهادة'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
