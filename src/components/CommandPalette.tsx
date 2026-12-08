import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Command,
  Copy,
  Download,
  FolderKanban,
  Globe,
  Lock,
  Mail,
  Search,
  X,
} from 'lucide-react';
import { Language } from '../types/portfolio';
import { UI_TEXT } from '../data/translations';

interface CommandPaletteProps {
  lang: Language;
  isOpen: boolean;
  cvUrl: string;
  cvFileName: string;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onCopyEmail: () => void;
  onToggleLanguage: (lang: Language) => void;
  onOpenOwnerDashboard: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  group: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  lang,
  isOpen,
  cvUrl,
  cvFileName,
  onClose,
  onNavigate,
  onCopyEmail,
  onToggleLanguage,
  onOpenOwnerDashboard,
}) => {
  const [query, setQuery] = useState('');
  const t = UI_TEXT[lang].cmd;

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commands: CommandItem[] = [
    {
      id: 'toggle-lang',
      label: t.items.toggleLang,
      group: t.groups.lang,
      icon: <Globe className="w-4 h-4 text-[#F59E0B]" />,
      action: () => onToggleLanguage(lang === 'ar' ? 'en' : 'ar'),
    },
    {
      id: 'nav-projects',
      label: t.items.projects,
      group: t.groups.nav,
      icon: <FolderKanban className="w-4 h-4 text-[#F59E0B]" />,
      action: () => onNavigate('projects'),
    },
    {
      id: 'nav-certs',
      label: t.items.certs,
      group: t.groups.nav,
      icon: <Award className="w-4 h-4 text-[#F59E0B]" />,
      action: () => onNavigate('certificates'),
    },
    {
      id: 'nav-contact',
      label: t.items.contact,
      group: t.groups.nav,
      icon: <Mail className="w-4 h-4 text-[#F59E0B]" />,
      action: () => onNavigate('contact'),
    },
    {
      id: 'download-cv',
      label: t.items.downloadCv,
      group: t.groups.cv,
      icon: <Download className="w-4 h-4 text-[#F59E0B]" />,
      action: () => {
        const a = document.createElement('a');
        a.href = cvUrl;
        a.download = cvFileName;
        a.click();
      },
    },
    {
      id: 'copy-email',
      label: t.items.copyEmail,
      group: t.groups.cv,
      icon: <Copy className="w-4 h-4 text-[#A1A1AA]" />,
      action: onCopyEmail,
    },
    {
      id: 'nav-studio',
      label: t.items.game,
      group: t.groups.nav,
      icon: <Command className="w-4 h-4 text-[#F59E0B]" />,
      action: () => onNavigate('code-studio'),
    },
    {
      id: 'owner-dashboard',
      label: t.items.owner,
      group: t.groups.admin,
      icon: <Lock className="w-4 h-4 text-[#71717A]" />,
      action: onOpenOwnerDashboard,
    },
  ];

  const filtered = query.trim()
    ? commands.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.group.toLowerCase().includes(query.toLowerCase())
      )
    : commands;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'ar' ? 'لوحة الأوامر السريعة' : 'Quick Command Menu'}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#0D0F14] border border-white/[0.12] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08] bg-[#0A0C10]">
          <Search className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            className="w-full bg-transparent text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق لوحة الأوامر' : 'Close menu'}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[56vh] overflow-y-auto p-2 divide-y divide-white/[0.04]">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#71717A]">
              {t.empty}
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.action();
                  onClose();
                }}
                className="w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-start hover:bg-white/[0.05] transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="shrink-0">{item.icon}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F4F4F5] truncate">
                      {item.label}
                    </p>
                    <p className="text-xs text-[#71717A]">{item.group}</p>
                  </div>
                </div>
                {lang === 'ar' ? (
                  <ArrowLeft className="w-4 h-4 text-[#71717A] group-hover:text-[#F59E0B] shrink-0" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#F59E0B] shrink-0" />
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
