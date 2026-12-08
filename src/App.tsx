/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { AboutContactSection } from './components/AboutContactSection';
import { CommandPalette } from './components/CommandPalette';
import { OwnerDashboard } from './components/OwnerDashboard';
import { IntroCurtain } from './components/IntroCurtain';
import { EditorialCursor } from './components/EditorialCursor';
import { ProjectDetailModal } from './components/ProjectModals';
import { CertificateDetailModal } from './components/CertificateModals';
import {
  INITIAL_CERTIFICATES,
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
} from './data/portfolioData';
import {
  CertificateItem,
  DeveloperProfile,
  Language,
  ProjectItem,
} from './types/portfolio';

const STORAGE_KEYS = {
  lang: 'mm_portfolio_lang_v3',
  profile: 'mm_portfolio_profile_v3',
  projects: 'mm_portfolio_projects_v3',
  certificates: 'mm_portfolio_certificates_v3',
  passcode: 'mm_portfolio_pin_v4',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    loadStored<Language>(STORAGE_KEYS.lang, 'ar')
  );
  const [profile, setProfile] = useState<DeveloperProfile>(() =>
    loadStored(STORAGE_KEYS.profile, INITIAL_PROFILE)
  );
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    loadStored(STORAGE_KEYS.projects, INITIAL_PROJECTS)
  );
  const [certificates, setCertificates] = useState<CertificateItem[]>(() =>
    loadStored(STORAGE_KEYS.certificates, INITIAL_CERTIFICATES)
  );
  const [passcode, setPasscode] = useState<string>(() =>
    loadStored(STORAGE_KEYS.passcode, '1924')
  );

  // Clean separation between Public Portfolio and Owner Dashboard
  const [viewMode, setViewMode] = useState<'public' | 'dashboard'>(() =>
    window.location.hash === '#admin' ? 'dashboard' : 'public'
  );
  const [isDashboardUnlocked, setIsDashboardUnlocked] = useState(false);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const showFeedback = (msg: string) => {
    setFeedbackMessage(msg);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // Ignore quota errors
    }
  }, [lang]);

  useEffect(() => {
    if (!feedbackMessage) return;
    const timer = setTimeout(() => setFeedbackMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [feedbackMessage]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setViewMode('dashboard');
      }
    };
    const handleGlobalKeys = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setViewMode('dashboard');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleGlobalKeys);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleGlobalKeys);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    } catch {
      // Ignore quota errors
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.certificates,
        JSON.stringify(certificates)
      );
    } catch {
      // Ignore quota errors
    }
  }, [certificates]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.passcode, JSON.stringify(passcode));
    } catch {
      // Ignore quota errors
    }
  }, [passcode]);

  const handleSaveProject = (
    projectData: Omit<ProjectItem, 'id'>,
    existingId?: string
  ) => {
    if (existingId) {
      setProjects((prev) =>
        prev.map((p) => (p.id === existingId ? { ...projectData, id: existingId } : p))
      );
      showFeedback('تم تحديث بيانات المشروع.');
    } else {
      const newProject: ProjectItem = {
        ...projectData,
        id: `proj-${Date.now()}`,
      };
      setProjects((prev) => [newProject, ...prev]);
      showFeedback('تمت إضافة المشروع بنجاح.');
    }
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    showFeedback('تم حذف المشروع.');
  };

  const handleSaveCertificate = (
    certData: Omit<CertificateItem, 'id'>,
    existingId?: string
  ) => {
    if (existingId) {
      setCertificates((prev) =>
        prev.map((c) => (c.id === existingId ? { ...certData, id: existingId } : c))
      );
      showFeedback('تم تحديث الشهادة.');
    } else {
      const newCert: CertificateItem = {
        ...certData,
        id: `cert-${Date.now()}`,
      };
      setCertificates((prev) => [newCert, ...prev]);
      showFeedback('تمت إضافة الشهادة بنجاح.');
    }
  };

  const handleDeleteCertificate = (id: string) => {
    setCertificates((prev) => prev.filter((c) => c.id !== id));
    showFeedback('تم حذف الشهادة.');
  };

  const handleResetDefaults = () => {
    setProfile(INITIAL_PROFILE);
    setProjects(INITIAL_PROJECTS);
    setCertificates(INITIAL_CERTIFICATES);
    localStorage.removeItem(STORAGE_KEYS.profile);
    localStorage.removeItem(STORAGE_KEYS.projects);
    localStorage.removeItem(STORAGE_KEYS.certificates);
    showFeedback('تمت استعادة بيانات السيرة الذاتية الأصلية.');
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showFeedback(
        lang === 'ar' ? 'تم نسخ البريد الإلكتروني.' : 'Email copied to clipboard.'
      );
    } catch {
      showFeedback(profile.email);
    }
  };

  if (viewMode === 'dashboard') {
    return (
      <>
        <OwnerDashboard
          profile={profile}
          projects={projects}
          certificates={certificates}
          passcode={passcode}
          isUnlocked={isDashboardUnlocked}
          onUnlock={(pin) => {
            if (pin === passcode) {
              setIsDashboardUnlocked(true);
              return true;
            }
            return false;
          }}
          onLockAndExit={() => {
            setIsDashboardUnlocked(false);
            setViewMode('public');
            if (window.location.hash === '#admin') {
              history.replaceState(null, '', window.location.pathname);
            }
          }}
          onExitToPublic={() => {
            setViewMode('public');
            if (window.location.hash === '#admin') {
              history.replaceState(null, '', window.location.pathname);
            }
          }}
          onUpdateProfile={(updated) => {
            setProfile(updated);
            showFeedback('تم حفظ تعديلات الملف الشخصي.');
          }}
          onSaveProject={handleSaveProject}
          onDeleteProject={handleDeleteProject}
          onSaveCertificate={handleSaveCertificate}
          onDeleteCertificate={handleDeleteCertificate}
          onChangePasscode={(newPin) => setPasscode(newPin)}
          onResetDefaults={handleResetDefaults}
        />

        {feedbackMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 start-5 z-50 px-4 py-3 rounded-xl bg-[#0D0F14] text-[#F4F4F5] text-sm font-medium shadow-2xl border border-[#F59E0B]/40"
          >
            {feedbackMessage}
          </div>
        )}
      </>
    );
  }

  const developerBrandName =
    lang === 'en' ? profile.englishName : profile.name;
  const educationTitle =
    lang === 'en'
      ? profile.educationTitleEn || profile.educationTitle
      : profile.educationTitle;
  const educationPlace =
    lang === 'en'
      ? profile.educationPlaceEn || profile.educationPlace
      : profile.educationPlace;

  return (
    <div className="min-h-screen flex flex-col bg-[#06070A] text-[#F4F4F5]">
      <IntroCurtain lang={lang} name={developerBrandName} />
      <EditorialCursor />
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 h-[2px] bg-[#F59E0B] origin-left z-50 pointer-events-none"
      />
      <Header
        lang={lang}
        developerName={developerBrandName}
        cvUrl={profile.cvUrl}
        cvFileName={profile.cvFileName}
      />

      <main className="flex-1">
        <Hero
          lang={lang}
          onToggleLanguage={setLang}
          profile={profile}
          projectsCount={projects.length}
          certificatesCount={certificates.length}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        <MarqueeRibbon lang={lang} />

        <ProjectsSection
          lang={lang}
          projects={projects}
          onSelectProject={setSelectedProject}
        />

        <CertificatesSection
          lang={lang}
          educationTitle={educationTitle}
          educationPlace={educationPlace}
          certificates={certificates}
          onSelectCertificate={setSelectedCertificate}
        />

        <AboutContactSection
          lang={lang}
          profile={profile}
          onOpenOwnerDashboard={() => setViewMode('dashboard')}
        />
      </main>

      {feedbackMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 start-5 z-50 px-4 py-3 rounded-xl bg-[#0D0F14] text-[#F4F4F5] text-sm font-medium shadow-2xl border border-[#F59E0B]/40"
        >
          {feedbackMessage}
        </div>
      )}

      <CommandPalette
        lang={lang}
        isOpen={isCommandPaletteOpen}
        cvUrl={profile.cvUrl}
        cvFileName={profile.cvFileName}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={scrollToSection}
        onCopyEmail={() => void handleCopyEmail()}
        onToggleLanguage={setLang}
        onOpenOwnerDashboard={() => setViewMode('dashboard')}
      />

      <ProjectDetailModal
        lang={lang}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CertificateDetailModal
        lang={lang}
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
