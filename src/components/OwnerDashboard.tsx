import React, { useRef, useState } from 'react';
import {
  Award,
  Camera,
  Check,
  Copy,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  FolderKanban,
  GitBranch,
  KeyRound,
  LayoutDashboard,
  Lock,
  Plus,
  RotateCcw,
  Trash2,
  User,
} from 'lucide-react';
import {
  CertificateItem,
  DeveloperProfile,
  ProjectItem,
} from '../types/portfolio';
import { DEFAULT_PORTRAIT_URL } from '../data/portfolioData';
import { CATEGORY_LABELS } from '../data/translations';
import { compressImageFile } from '../utils/imageHelpers';
import { ProjectFormModal } from './ProjectModals';
import { CertificateFormModal } from './CertificateModals';

type DashboardTab =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'certificates'
  | 'deploy';

interface OwnerDashboardProps {
  profile: DeveloperProfile;
  projects: ProjectItem[];
  certificates: CertificateItem[];
  passcode: string;
  isUnlocked: boolean;
  onUnlock: (pin: string) => boolean;
  onLockAndExit: () => void;
  onExitToPublic: () => void;
  onUpdateProfile: (updated: DeveloperProfile) => void;
  onSaveProject: (project: Omit<ProjectItem, 'id'>, existingId?: string) => void;
  onDeleteProject: (id: string) => void;
  onSaveCertificate: (
    cert: Omit<CertificateItem, 'id'>,
    existingId?: string
  ) => void;
  onDeleteCertificate: (id: string) => void;
  onChangePasscode: (newPin: string) => void;
  onResetDefaults: () => void;
}

export const OwnerDashboard: React.FC<OwnerDashboardProps> = ({
  profile,
  projects,
  certificates,
  passcode,
  isUnlocked,
  onUnlock,
  onLockAndExit,
  onExitToPublic,
  onUpdateProfile,
  onSaveProject,
  onDeleteProject,
  onSaveCertificate,
  onDeleteCertificate,
  onChangePasscode,
  onResetDefaults,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [profileForm, setProfileForm] = useState<DeveloperProfile>(profile);
  const [profileSaved, setProfileSaved] = useState(false);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null
  );

  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<CertificateItem | null>(null);

  const [newPin, setNewPin] = useState('');
  const [pinChangedMsg, setPinChangedMsg] = useState(false);
  const [copiedGit, setCopiedGit] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onUnlock(pinInput.trim());
    if (!ok) {
      setPinError(true);
    } else {
      setPinError(false);
      setPinInput('');
      setProfileForm(profile);
    }
  };

  if (!isUnlocked) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#06070A] architectural-grid flex items-center justify-center p-4 sm:p-6"
      >
        <div className="w-full max-w-md rounded-2xl border border-white/[0.12] bg-[#0D0F14] p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center">
              <Lock className="w-6 h-6 text-[#F59E0B]" />
            </div>
            <button
              type="button"
              onClick={onExitToPublic}
              className="text-xs text-[#A1A1AA] hover:text-[#F4F4F5] cursor-pointer"
            >
              العودة للموقع العام
            </button>
          </div>

          <div>
            <h1 className="font-display text-2xl font-bold text-[#F4F4F5]">
              لوحة تحكم المالك
            </h1>
            <p className="text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
              هذا القسم مخصص لمالك البورتفوليو لإدارة المشاريع، الشهادات، والصورة الشخصية بعيداً عن زوار الموقع.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1.5">
                رمز الدخول السري للمالك
              </label>
              <input
                type="password"
                autoFocus
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                dir="ltr"
                placeholder="••••"
                className="w-full px-4 py-3 text-base font-mono tracking-widest text-[#F4F4F5] bg-[#06070A] rounded-xl border border-white/[0.12] focus:border-[#F59E0B] focus:outline-none"
              />
              {pinError && (
                <p role="alert" className="text-xs text-red-400 mt-2">
                  رمز الدخول غير صحيح.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl transition-colors cursor-pointer"
            >
              دخول إلى لوحة التحكم
            </button>
          </form>
        </div>
      </div>
    );
  }

  const handleAvatarUpload = async (file?: File) => {
    if (!file) return;
    setAvatarError(null);
    try {
      const compressed = await compressImageFile(file, 1000, 0.85);
      const updated = { ...profileForm, avatarUrl: compressed };
      setProfileForm(updated);
      onUpdateProfile(updated);
    } catch (err) {
      setAvatarError(
        err instanceof Error ? err.message : 'تعذّر معالجة الصورة.'
      );
    }
  };

  const handleSaveProfileForm = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(profileForm);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2400);
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        profile,
        projects,
        certificates,
        exportedAt: new Date().toISOString(),
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const gitCommands = `git init
git add .
git commit -m "Deploy Mohammed Musrea 3D Bilingual Portfolio"
git branch -M main
git remote add origin https://github.com/mohmmed7869/portfolio.git
git push -u origin main`;

  const handleCopyGit = async () => {
    try {
      await navigator.clipboard.writeText(gitCommands);
      setCopiedGit(true);
      setTimeout(() => setCopiedGit(false), 2400);
    } catch {
      setCopiedGit(false);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#06070A] text-[#F4F4F5] flex flex-col">
      {/* Dashboard Top Bar */}
      <header className="sticky top-0 z-30 bg-[#0A0C10] border-b border-white/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <LayoutDashboard className="w-5 h-5 text-[#F59E0B] shrink-0" />
            <span className="font-display font-bold text-sm sm:text-lg truncate">
              لوحة إدارة البورتفوليو
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onExitToPublic}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>معاينة الموقع العام</span>
            </button>

            <button
              type="button"
              onClick={onLockAndExit}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-medium text-[#D4D4D8] hover:text-[#F4F4F5] border border-white/[0.12] rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>قفل</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 space-y-2">
          {[
            {
              id: 'overview' as DashboardTab,
              label: 'نظرة عامة',
              icon: <LayoutDashboard className="w-4 h-4" />,
            },
            {
              id: 'profile' as DashboardTab,
              label: 'الملف الشخصي والصورة',
              icon: <User className="w-4 h-4" />,
            },
            {
              id: 'projects' as DashboardTab,
              label: `إدارة المشاريع (${projects.length})`,
              icon: <FolderKanban className="w-4 h-4" />,
            },
            {
              id: 'certificates' as DashboardTab,
              label: `إدارة الشهادات (${certificates.length})`,
              icon: <Award className="w-4 h-4" />,
            },
            {
              id: 'deploy' as DashboardTab,
              label: 'الرفع على GitHub والتصدير',
              icon: <GitBranch className="w-4 h-4" />,
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F59E0B] text-[#06070A] font-semibold'
                    : 'bg-[#0D0F14] text-[#A1A1AA] hover:text-[#F4F4F5] border border-white/[0.06]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Workspace */}
        <main className="lg:col-span-9 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-6 rounded-2xl bg-[#0D0F14] border border-white/[0.08]">
                  <p className="text-xs text-[#A1A1AA]">إجمالي المشاريع</p>
                  <p className="font-mono tabular-nums text-3xl font-bold text-[#F4F4F5] mt-2">
                    {projects.length}
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-[#0D0F14] border border-white/[0.08]">
                  <p className="text-xs text-[#A1A1AA]">الشهادات الموثّقة</p>
                  <p className="font-mono tabular-nums text-3xl font-bold text-[#F4F4F5] mt-2">
                    {certificates.length}
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-[#0D0F14] border border-white/[0.08]">
                  <p className="text-xs text-[#A1A1AA]">ملف السيرة الذاتية</p>
                  <p className="font-mono text-sm font-semibold text-[#F59E0B] mt-3 truncate">
                    {profile.cvFileName}
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0D0F14] border border-white/[0.08] space-y-4">
                <h2 className="font-display text-lg font-bold text-[#F4F4F5]">
                  إجراءات سريعة
                </h2>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProject(null);
                      setProjectModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>إضافة مشروع</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingCert(null);
                      setCertModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F4F4F5] bg-[#161922] border border-white/[0.12] hover:border-[#F59E0B] rounded-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-[#F59E0B]" />
                    <span>إضافة شهادة</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F4F4F5] bg-[#161922] border border-white/[0.12] hover:border-[#F59E0B] rounded-xl cursor-pointer"
                  >
                    <Camera className="w-4 h-4 text-[#F59E0B]" />
                    <span>تغيير صورتك الشخصية</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <form
              onSubmit={handleSaveProfileForm}
              className="p-5 sm:p-8 rounded-2xl bg-[#0D0F14] border border-white/[0.08] space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <h2 className="font-display text-xl font-bold text-[#F4F4F5]">
                  تعديل الملف الشخصي والصورة
                </h2>
                {profileSaved && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#F59E0B]">
                    <Check className="w-4 h-4" />
                    <span>تم الحفظ</span>
                  </span>
                )}
              </div>

              {/* Avatar Upload Studio */}
              <div className="flex flex-wrap items-center gap-5 p-4 rounded-xl bg-[#06070A] border border-white/[0.08]">
                <img
                  src={profileForm.avatarUrl}
                  alt={profileForm.name}
                  className="w-24 h-28 rounded-xl object-cover object-top border border-white/[0.12]"
                />
                <div className="space-y-2.5">
                  <p className="text-sm font-semibold text-[#F4F4F5]">
                    الصورة الشخصية الظاهرة للزوار
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => avatarInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg cursor-pointer"
                    >
                      <Camera className="w-4 h-4" />
                      <span>رفع صورة جديدة</span>
                    </button>
                    {profileForm.avatarUrl !== DEFAULT_PORTRAIT_URL && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated = {
                            ...profileForm,
                            avatarUrl: DEFAULT_PORTRAIT_URL,
                          };
                          setProfileForm(updated);
                          onUpdateProfile(updated);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#D4D4D8] bg-[#161922] border border-white/[0.1] rounded-lg cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>استعادة الافتراضية</span>
                      </button>
                    )}
                  </div>
                  {avatarError && (
                    <p className="text-xs text-red-400">{avatarError}</p>
                  )}
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      void handleAvatarUpload(file);
                      e.target.value = '';
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    الاسم بالعربية
                  </label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, name: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    الاسم بالإنجليزية
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={profileForm.englishName}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        englishName: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    المسمى المهني (عربي)
                  </label>
                  <input
                    type="text"
                    value={profileForm.role}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, role: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    Role (English)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={profileForm.roleEn}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, roleEn: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    العنوان الرئيسي (عربي)
                  </label>
                  <input
                    type="text"
                    value={profileForm.headline}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        headline: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    Headline (English)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={profileForm.headlineEn}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        headlineEn: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    النبذة التعريفية (عربي)
                  </label>
                  <textarea
                    rows={3}
                    value={profileForm.bio}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, bio: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    Bio (English)
                  </label>
                  <textarea
                    rows={3}
                    dir="ltr"
                    value={profileForm.bioEn}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, bioEn: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={profileForm.email}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, email: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    رقم الهاتف
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={profileForm.phone}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, phone: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    رابط GitHub
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={profileForm.githubUrl}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        githubUrl: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A1A1AA] mb-1.5">
                    رابط LinkedIn
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={profileForm.linkedinUrl}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        linkedinUrl: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl cursor-pointer"
                >
                  حفظ تعديلات الملف
                </button>
              </div>
            </form>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-[#F4F4F5]">
                  إدارة المشاريع
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditingProject(null);
                    setProjectModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة مشروع جديد</span>
                </button>
              </div>

              <div className="space-y-3">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-5 rounded-2xl bg-[#0D0F14] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                        <span className="text-[#F59E0B] font-semibold">
                          {CATEGORY_LABELS.ar[proj.categoryKey]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{proj.year}</span>
                      </div>
                      <h3 className="font-display font-bold text-base text-[#F4F4F5] truncate">
                        {proj.title}
                      </h3>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          dir="ltr"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#71717A] hover:text-[#F59E0B]"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span className="truncate">{proj.liveUrl}</span>
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProject(proj);
                          setProjectModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#E4E4E7] bg-[#161922] border border-white/[0.1] hover:border-[#F59E0B] rounded-lg cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>تعديل</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteProject(proj.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-red-400 bg-[#161922] border border-white/[0.08] hover:border-red-500/40 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>حذف</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-[#F4F4F5]">
                  إدارة الشهادات
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditingCert(null);
                    setCertModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة شهادة جديدة</span>
                </button>
              </div>

              <div className="space-y-3">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-5 rounded-2xl bg-[#0D0F14] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                        <span className="text-[#F59E0B] font-semibold">
                          {cert.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{cert.issueDate}</span>
                      </div>
                      <h3 className="font-display font-bold text-base text-[#F4F4F5] truncate">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-[#71717A]">
                        {cert.issuer} ·{' '}
                        <span className="font-mono">{cert.credentialId}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCert(cert);
                          setCertModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#E4E4E7] bg-[#161922] border border-white/[0.1] hover:border-[#F59E0B] rounded-lg cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>تعديل</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteCertificate(cert.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-red-400 bg-[#161922] border border-white/[0.08] hover:border-red-500/40 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>حذف</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'deploy' && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-[#0D0F14] border border-white/[0.08] space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#F4F4F5]">
                    رفع المشروع على حسابك في GitHub
                  </h2>
                  <p className="text-sm text-[#A1A1AA] mt-1">
                    لأن النشر على حسابك الشخصي يتطلب صلاحيات الدخول الخاصة بك، قم بتنزيل الكود ثم نفّذ هذه الأوامر لرفعه إلى{' '}
                    <span className="font-mono text-[#F59E0B]" dir="ltr">
                      github.com/mohmmed7869
                    </span>
                    :
                  </p>
                </div>

                <div className="relative rounded-xl bg-[#06070A] border border-white/[0.08] p-4">
                  <pre
                    dir="ltr"
                    className="text-xs sm:text-sm font-mono text-[#E4E4E7] overflow-x-auto leading-relaxed"
                  >
                    {gitCommands}
                  </pre>
                  <button
                    type="button"
                    onClick={handleCopyGit}
                    className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg cursor-pointer"
                  >
                    {copiedGit ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>تم نسخ الأوامر</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>نسخ أوامر Git</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F4F4F5] bg-[#161922] border border-white/[0.12] hover:border-[#F59E0B] rounded-xl cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#F59E0B]" />
                    <span>تصدير نسخة البيانات (JSON)</span>
                  </button>

                  <button
                    type="button"
                    onClick={onResetDefaults}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#A1A1AA] hover:text-[#F4F4F5] bg-[#161922] border border-white/[0.08] rounded-xl cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>استعادة بيانات السيرة الذاتية الأصلية</span>
                  </button>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#0D0F14] border border-white/[0.08] space-y-4">
                <div className="flex items-center gap-2">
                  <KeyRound className="w-5 h-5 text-[#F59E0B]" />
                  <h3 className="font-display text-lg font-bold text-[#F4F4F5]">
                    تغيير رمز الدخول للوحة التحكم
                  </h3>
                </div>
                <p className="text-xs text-[#A1A1AA]">
                  الرمز الحالي: <span className="font-mono text-[#F4F4F5]">{passcode}</span>
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    dir="ltr"
                    placeholder="أدخل رمزاً جديداً (4 أرقام أو أكثر)"
                    className="px-3.5 py-2 text-sm font-mono text-[#F4F4F5] bg-[#06070A] rounded-lg border border-white/[0.1] focus:border-[#F59E0B] focus:outline-none min-w-[220px]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newPin.trim().length >= 4) {
                        onChangePasscode(newPin.trim());
                        setNewPin('');
                        setPinChangedMsg(true);
                        setTimeout(() => setPinChangedMsg(false), 2400);
                      }
                    }}
                    className="px-4 py-2 text-sm font-semibold text-[#06070A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg cursor-pointer"
                  >
                    تحديث الرمز
                  </button>
                  {pinChangedMsg && (
                    <span className="text-xs text-[#F59E0B]">
                      تم تحديث رمز الدخول
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <ProjectFormModal
        isOpen={projectModalOpen}
        editingProject={editingProject}
        onClose={() => setProjectModalOpen(false)}
        onSave={onSaveProject}
      />

      <CertificateFormModal
        isOpen={certModalOpen}
        editingCert={editingCert}
        onClose={() => setCertModalOpen(false)}
        onSave={onSaveCertificate}
      />
    </div>
  );
};
