import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderKanban,
  Inbox,
  LayoutGrid,
  Loader2,
  Lock,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Trophy,
  Upload,
} from 'lucide-react';
import {signInWithPopup, signOut, type User} from 'firebase/auth';
import {useEffect, useRef, useState} from 'react';
import {auth, googleProvider, isOwnerUser, OWNER_EMAIL} from '../firebase';
import type {UITranslations} from '../i18n/translations';
import {
  deleteOwnerInquiry,
  fetchOwnerInquiries,
  type ContactInquiryRecord,
} from '../services/portfolioStore';
import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  FutureConceptItem,
  LanguageCode,
  PortfolioData,
  ProjectItem,
} from '../types/portfolio';
import {readDocumentFileForCloud} from '../utils/imageCompression';
import AboutSection from './AboutSection';
import AchievementsSection from './AchievementsSection';
import ContactSection from './ContactSection';
import type {EditorModalTarget} from './EditPortfolioDrawer';
import EducationCertsSection from './EducationCertsSection';
import ExperienceSection from './ExperienceSection';
import HeroSection from './HeroSection';
import InnovationLabSection from './InnovationLabSection';
import ProjectsSection from './ProjectsSection';
import SkillsSection from './SkillsSection';
import VisionSection from './VisionSection';

interface AdminWorkspaceProps {
  user: User | null;
  authReady: boolean;
  portfolio: PortfolioData;
  language: LanguageCode;
  t: UITranslations;
  saveState: 'idle' | 'saving' | 'saved' | 'error';
  saveError: string | null;
  onChangeLanguage: (lang: LanguageCode) => void;
  onNavigatePublic: () => void;
  onOpenEditorTarget: (target: EditorModalTarget) => void;
  onDeleteAchievement: (id: string) => void;
  onDeleteProject: (id: string) => void;
  onDeleteConcept: (id: string) => void;
  onDeleteExperience: (id: string) => void;
  onDeleteEducation: (id: string) => void;
  onDeleteCertification: (id: string) => void;
  onUpdateSkillLabel: (categoryId: string, skillId: string, label: string) => void;
  onAddSkill: (categoryId: string, name: string, percentOrLabel?: number | string) => void;
  onDeleteSkill: (categoryId: string, skillId: string) => void;
  onUpdateResumeUpload: (name: string, dataUrl: string) => void;
  onImportPortfolio: (data: PortfolioData) => void;
  onResetPortfolio: () => void;
  onOpenResume: () => void;
  onForceSave: () => void;
}

type AdminTab = 'manage' | 'visual' | 'resume' | 'inquiries';

export default function AdminWorkspace({
  user,
  authReady,
  portfolio,
  language,
  t,
  saveState,
  saveError,
  onChangeLanguage,
  onNavigatePublic,
  onOpenEditorTarget,
  onDeleteAchievement,
  onDeleteProject,
  onDeleteConcept,
  onDeleteExperience,
  onDeleteEducation,
  onDeleteCertification,
  onUpdateSkillLabel,
  onAddSkill,
  onDeleteSkill,
  onUpdateResumeUpload,
  onImportPortfolio,
  onResetPortfolio,
  onOpenResume,
  onForceSave,
}: AdminWorkspaceProps) {
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('manage');
  const [inquiries, setInquiries] = useState<ContactInquiryRecord[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const jsonInputRef = useRef<HTMLInputElement | null>(null);

  const verifiedOwner = isOwnerUser(user);

  useEffect(() => {
    if (!authReady || !user) return;
    if (!isOwnerUser(user)) {
      setAuthError(
        `Access denied for ${user.email || 'this account'}. Only verified owner (${OWNER_EMAIL}) can access the private dashboard.`
      );
      void signOut(auth);
    }
  }, [authReady, user]);

  useEffect(() => {
    if (!verifiedOwner || activeTab !== 'inquiries') return;
    setLoadingInquiries(true);
    setInquiryError(null);
    fetchOwnerInquiries()
      .then((items) => setInquiries(items))
      .catch(() => {
        setInquiryError('Unable to load inquiries right now. Check Firebase permissions.');
      })
      .finally(() => setLoadingInquiries(false));
  }, [verifiedOwner, activeTab]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setSigningIn(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (!isOwnerUser(cred.user)) {
        await signOut(auth);
        setAuthError(
          `Access denied: ${cred.user.email || 'signed-in account'} is not authorized. Please sign in with ${OWNER_EMAIL}.`
        );
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError('Unable to complete Google sign-in. Please allow popups and try again.');
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      await deleteOwnerInquiry(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setInquiryError('Unable to delete inquiry right now.');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(portfolio, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jonnakuti_portfolio_backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (file: File) => {
    setUploadError(null);
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed || typeof parsed !== 'object' || !parsed.hero || !parsed.projects) {
        setUploadError('Invalid portfolio JSON backup.');
        return;
      }
      onImportPortfolio(parsed as PortfolioData);
    } catch {
      setUploadError('Unable to parse JSON file.');
    }
  };

  const handleResumeFile = async (file: File) => {
    setUploadError(null);
    try {
      const {dataUrl} = await readDocumentFileForCloud(file);
      onUpdateResumeUpload(file.name, dataUrl);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to upload resume.');
    }
  };

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050A18] px-6 text-slate-200">
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <Loader2 className="h-5 w-5 animate-spin text-blue-400" />
          Verifying owner session...
        </div>
      </div>
    );
  }

  if (!verifiedOwner) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#050A18] px-6 py-12 text-slate-100">
        <div className="glass-panel w-full max-w-md rounded-2xl border border-slate-800 bg-[#0A1329]/95 p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>

          <h1 className="mt-5 font-display text-2xl font-bold text-white">
            Private Portfolio Admin
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Restricted owner portal. Authenticate with the authorized portfolio owner Google account to edit content, upload project screenshots, and view inquiries.
          </p>

          {authError && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="button"
            disabled={signingIn}
            onClick={handleGoogleSignIn}
            className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:opacity-60"
          >
            {signingIn ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ShieldCheck className="h-4 w-4" />
            )}
            {signingIn ? 'Authenticating...' : 'Sign In as Portfolio Owner'}
          </button>

          <button
            type="button"
            onClick={onNavigatePublic}
            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-800 px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Public Portfolio
          </button>
        </div>
      </div>
    );
  }

  const currentEducation =
    portfolio.education.find((e) => e.id === 'edu-ctuap' || e.status === 'Current Education') ||
    portfolio.education[portfolio.education.length - 1];

  return (
    <div className="min-h-screen bg-[#050A18] text-slate-100">
      {/* Sticky Private Admin Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#070E21]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">
                Private Admin Dashboard
              </p>
              <p className="text-xs text-slate-400">{user?.email}</p>
            </div>
          </div>

          {/* Save Status & Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs">
              {saveState === 'saving' && (
                <span className="inline-flex items-center gap-1.5 text-blue-300">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Saving to cloud...
                </span>
              )}
              {saveState === 'saved' && (
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Saved persistently
                </span>
              )}
              {saveState === 'error' && (
                <button
                  type="button"
                  onClick={onForceSave}
                  className="inline-flex items-center gap-1.5 text-rose-300 hover:text-rose-200"
                >
                  <AlertCircle className="h-3.5 w-3.5" />
                  {saveError || 'Save failed — click to retry'}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onNavigatePublic}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400"
            >
              <ExternalLink className="h-3.5 w-3.5 text-blue-400" />
              View Public Site
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-rose-400/50 hover:text-rose-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Workspace Tabs */}
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 border-t border-slate-800/80 px-6 py-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('manage')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'manage'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Manage Content
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('visual')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'visual'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Live Visual Editor
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('resume')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'resume'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            Resume Upload
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'inquiries'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            <Inbox className="h-3.5 w-3.5" />
            Contact Inbox
          </button>
        </div>
      </header>

      {activeTab === 'manage' && (
        <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
          {/* Core Sections */}
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-white">Core Profile Sections</h2>
            <p className="mt-1 text-xs text-slate-400">
              Update your name, headline, introduction, portrait, entrepreneurial vision, or contact channels.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <button
                type="button"
                onClick={() => onOpenEditorTarget({type: 'hero'})}
                className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0D1833] px-4 py-3 text-left text-xs font-semibold text-slate-100 hover:border-blue-400"
              >
                <Pencil className="h-4 w-4 text-blue-400 shrink-0" />
                Hero, Name &amp; Intro
              </button>
              <button
                type="button"
                onClick={() => onOpenEditorTarget({type: 'about'})}
                className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0D1833] px-4 py-3 text-left text-xs font-semibold text-slate-100 hover:border-blue-400"
              >
                <Pencil className="h-4 w-4 text-blue-400 shrink-0" />
                About &amp; Portrait
              </button>
              <button
                type="button"
                onClick={() => onOpenEditorTarget({type: 'vision'})}
                className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0D1833] px-4 py-3 text-left text-xs font-semibold text-slate-100 hover:border-blue-400"
              >
                <Pencil className="h-4 w-4 text-violet-400 shrink-0" />
                Entrepreneurial Vision
              </button>
              <button
                type="button"
                onClick={() => onOpenEditorTarget({type: 'contact'})}
                className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0D1833] px-4 py-3 text-left text-xs font-semibold text-slate-100 hover:border-blue-400"
              >
                <Pencil className="h-4 w-4 text-blue-400 shrink-0" />
                Contact &amp; Social Links
              </button>
            </div>
          </section>

          {/* Projects Manager (with screenshot upload trigger) */}
          <section className="glass-panel rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FolderKanban className="h-5 w-5 text-blue-400" />
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Projects ({portfolio.projects.length})
                  </h2>
                  <p className="text-xs text-slate-400">
                    Edit project details, upload screenshots, or add new projects.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenEditorTarget({type: 'project', item: null})}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-500"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Project
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {portfolio.projects.map((proj: ProjectItem) => (
                <div
                  key={proj.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070E20] p-3.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={proj.imageUrl}
                      alt={proj.title}
                      className="h-12 w-16 rounded-lg border border-slate-800 object-cover shrink-0 bg-[#050A18]"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">{proj.title}</p>
                      <p className="truncate text-xs text-slate-400">
                        {proj.stage} · {proj.category}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenEditorTarget({type: 'project', item: proj})}
                      className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${proj.title}`}
                      onClick={() => onDeleteProject(proj.id)}
                      className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements Manager */}
          <section className="glass-panel rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Trophy className="h-5 w-5 text-violet-400" />
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Achievements ({portfolio.achievements.length})
                  </h2>
                  <p className="text-xs text-slate-400">
                    Add event names, photographs, and verified certificate links.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenEditorTarget({type: 'achievement', item: null})}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-500"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Achievement
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {portfolio.achievements.map((ach: AchievementItem) => (
                <div
                  key={ach.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070E20] p-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{ach.title}</p>
                    <p className="truncate text-xs text-slate-400">
                      {ach.year} · {ach.highlight}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenEditorTarget({type: 'achievement', item: ach})}
                      className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${ach.title}`}
                      onClick={() => onDeleteAchievement(ach.id)}
                      className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education, Certificates, Concepts & Timeline Quick Lists */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Academic Records */}
            <section className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-white">
                  Academic Background ({portfolio.education.length})
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenEditorTarget({type: 'education', item: null})}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-blue-400"
                >
                  <Plus className="h-3.5 w-3.5 text-blue-400" />
                  Add
                </button>
              </div>
              <div className="mt-3 space-y-2.5">
                {portfolio.education.map((edu: EducationItem) => (
                  <div
                    key={edu.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070E20] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">{edu.degree}</p>
                      <p className="truncate text-xs text-slate-400">{edu.institution}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenEditorTarget({type: 'education', item: edu})}
                        className="rounded border border-slate-700 px-2 py-1 text-xs text-slate-200 hover:border-blue-400"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${edu.degree}`}
                        onClick={() => onDeleteEducation(edu.id)}
                        className="rounded border border-slate-800 p-1 text-slate-400 hover:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Private Certificates Vault */}
            <section className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Private Certificates ({portfolio.certifications.length})
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Stored privately here — hidden from the public portfolio.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenEditorTarget({type: 'certification', item: null})}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-blue-400"
                >
                  <Plus className="h-3.5 w-3.5 text-blue-400" />
                  Add
                </button>
              </div>
              <div className="mt-3 space-y-2.5">
                {portfolio.certifications.map((cert: CertificationItem) => (
                  <div
                    key={cert.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070E20] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">{cert.title}</p>
                      <p className="truncate text-xs text-slate-400">
                        {cert.category} · {cert.issuer}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenEditorTarget({type: 'certification', item: cert})}
                        className="rounded border border-slate-700 px-2 py-1 text-xs text-slate-200 hover:border-blue-400"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${cert.title}`}
                        onClick={() => onDeleteCertification(cert.id)}
                        className="rounded border border-slate-800 p-1 text-slate-400 hover:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Future Concepts */}
            <section className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-white">
                  Innovation Lab Concepts ({portfolio.futureConcepts.length})
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenEditorTarget({type: 'concept', item: null})}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-blue-400"
                >
                  <Plus className="h-3.5 w-3.5 text-violet-400" />
                  Add
                </button>
              </div>
              <div className="mt-3 space-y-2.5">
                {portfolio.futureConcepts.map((c: FutureConceptItem) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070E20] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">{c.title}</p>
                      <p className="truncate text-xs text-slate-400">{c.category}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenEditorTarget({type: 'concept', item: c})}
                        className="rounded border border-slate-700 px-2 py-1 text-xs text-slate-200 hover:border-blue-400"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${c.title}`}
                        onClick={() => onDeleteConcept(c.id)}
                        className="rounded border border-slate-800 p-1 text-slate-400 hover:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience Timeline */}
            <section className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-white">
                  Experience &amp; Initiatives ({portfolio.experiences.length})
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenEditorTarget({type: 'experience', item: null})}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-blue-400"
                >
                  <Plus className="h-3.5 w-3.5 text-blue-400" />
                  Add
                </button>
              </div>
              <div className="mt-3 space-y-2.5">
                {portfolio.experiences.map((exp: ExperienceItem) => (
                  <div
                    key={exp.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070E20] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">{exp.title}</p>
                      <p className="truncate text-xs text-slate-400">
                        {exp.organization} · {exp.timeframe}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenEditorTarget({type: 'experience', item: exp})}
                        className="rounded border border-slate-700 px-2 py-1 text-xs text-slate-200 hover:border-blue-400"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${exp.title}`}
                        onClick={() => onDeleteExperience(exp.id)}
                        className="rounded border border-slate-800 p-1 text-slate-400 hover:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Skills Quick Note + Backup Controls */}
          <section className="glass-panel rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Backups, Skills &amp; Recovery
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Use the Live Visual Editor tab to add, remove, or organize verified skills across categories.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('visual')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-200 hover:bg-blue-500/20"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Edit Skills Visually
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3.5 py-2 text-xs font-semibold text-slate-100 hover:border-blue-400"
                >
                  <Download className="h-3.5 w-3.5 text-blue-400" />
                  Export JSON
                </button>
                <button
                  type="button"
                  onClick={() => jsonInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3.5 py-2 text-xs font-semibold text-slate-100 hover:border-blue-400"
                >
                  <Upload className="h-3.5 w-3.5 text-violet-400" />
                  Import JSON
                </button>
                <input
                  ref={jsonInputRef}
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleImportJson(file);
                  }}
                />
                <button
                  type="button"
                  onClick={onResetPortfolio}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 px-3.5 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Defaults
                </button>
              </div>
            </div>
            {uploadError && <p className="mt-3 text-xs text-rose-400">{uploadError}</p>}
          </section>
        </main>
      )}

      {activeTab === 'visual' && (
        <div>
          <div className="mx-auto max-w-6xl px-6 pt-6">
            <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-xs text-blue-200">
              Live Visual Editor active: click any Edit, Add, Delete, or Skill category control below. Every change syncs automatically to the persistent cloud database.
            </div>
          </div>
          <HeroSection
            hero={portfolio.hero}
            education={currentEducation}
            language={language}
            t={t}
            canEdit={true}
            onChangeLanguage={onChangeLanguage}
            onOpenResume={onOpenResume}
            onEditHero={() => onOpenEditorTarget({type: 'hero'})}
          />
          <AboutSection
            about={portfolio.about}
            t={t}
            canEdit={true}
            onEditAbout={() => onOpenEditorTarget({type: 'about'})}
          />
          <AchievementsSection
            achievements={portfolio.achievements}
            t={t}
            canEdit={true}
            onEditAchievement={(item) => onOpenEditorTarget({type: 'achievement', item})}
            onAddAchievement={() => onOpenEditorTarget({type: 'achievement', item: null})}
            onDeleteAchievement={onDeleteAchievement}
          />
          <SkillsSection
            categories={portfolio.skillCategories}
            t={t}
            canEdit={true}
            onUpdateSkillLabel={onUpdateSkillLabel}
            onAddSkill={onAddSkill}
            onDeleteSkill={onDeleteSkill}
          />
          <ProjectsSection
            projects={portfolio.projects}
            t={t}
            canEdit={true}
            onEditProject={(project) => onOpenEditorTarget({type: 'project', item: project})}
            onAddProject={() => onOpenEditorTarget({type: 'project', item: null})}
            onDeleteProject={onDeleteProject}
          />
          <InnovationLabSection
            concepts={portfolio.futureConcepts}
            projects={portfolio.projects}
            vision={portfolio.vision}
            t={t}
            canEdit={true}
            onEditConcept={(concept) => onOpenEditorTarget({type: 'concept', item: concept})}
            onAddConcept={() => onOpenEditorTarget({type: 'concept', item: null})}
            onDeleteConcept={onDeleteConcept}
            onEditVision={() => onOpenEditorTarget({type: 'vision'})}
          />
          <VisionSection
            vision={portfolio.vision}
            t={t}
            canEdit={true}
            onEditVision={() => onOpenEditorTarget({type: 'vision'})}
          />
          <ExperienceSection
            experiences={portfolio.experiences}
            t={t}
            canEdit={true}
            onEditExperience={(item) => onOpenEditorTarget({type: 'experience', item})}
            onAddExperience={() => onOpenEditorTarget({type: 'experience', item: null})}
            onDeleteExperience={onDeleteExperience}
          />
          <EducationCertsSection
            education={portfolio.education}
            certifications={portfolio.certifications}
            t={t}
            canEdit={true}
            onEditEducation={(item) => onOpenEditorTarget({type: 'education', item})}
            onAddEducation={() => onOpenEditorTarget({type: 'education', item: null})}
            onDeleteEducation={onDeleteEducation}
            onEditCertification={(item) => onOpenEditorTarget({type: 'certification', item})}
            onAddCertification={() => onOpenEditorTarget({type: 'certification', item: null})}
            onDeleteCertification={onDeleteCertification}
          />
          <ContactSection
            contact={portfolio.contact}
            t={t}
            canEdit={true}
            onEditContact={() => onOpenEditorTarget({type: 'contact'})}
          />
        </div>
      )}

      {activeTab === 'resume' && (
        <main className="mx-auto max-w-3xl px-6 py-8">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-5 w-5 text-blue-400" />
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Upload Official PDF / Document Resume
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Visitors on the public portfolio can download your official uploaded resume directly from the Smart Resume Centre, alongside your dynamically tailored AI, Software Development, and Innovation tracks.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500">
                <Upload className="h-3.5 w-3.5" />
                Upload Resume (PDF/PNG/JPG)
                <input
                  type="file"
                  accept="application/pdf,image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleResumeFile(file);
                  }}
                />
              </label>

              {portfolio.customResumeDataUrl && (
                <button
                  type="button"
                  onClick={() => onUpdateResumeUpload('', '')}
                  className="rounded-lg border border-rose-500/30 px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/10"
                >
                  Remove ({portfolio.customResumeName || 'Uploaded Resume'})
                </button>
              )}
            </div>

            {portfolio.customResumeName && (
              <p className="mt-4 text-xs text-emerald-300">
                Active uploaded resume: {portfolio.customResumeName}
              </p>
            )}
            {uploadError && <p className="mt-3 text-xs text-rose-400">{uploadError}</p>}
          </div>
        </main>
      )}

      {activeTab === 'inquiries' && (
        <main className="mx-auto max-w-4xl px-6 py-8">
          <div className="glass-panel rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-white">
              Private Contact &amp; Collaboration Inbox
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Inquiries submitted via the public Contact form are encrypted in transit and readable only when authenticated as the portfolio owner.
            </p>

            {inquiryError && (
              <p className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
                {inquiryError}
              </p>
            )}

            <div className="mt-5 space-y-3">
              {loadingInquiries ? (
                <div className="flex items-center justify-center gap-2 py-8 text-xs text-slate-400">
                  <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
                  Loading inquiries...
                </div>
              ) : inquiries.length === 0 ? (
                <p className="rounded-xl border border-slate-800 bg-[#070E20] p-6 text-center text-xs text-slate-400">
                  No contact form inquiries recorded yet.
                </p>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-xl border border-slate-800 bg-[#070E20] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-blue-300">{inq.category}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-slate-500">
                          {new Date(inq.receivedAt).toLocaleString()}
                        </span>
                        <button
                          type="button"
                          aria-label={`Delete inquiry from ${inq.name}`}
                          onClick={() => void handleDeleteInquiry(inq.id)}
                          className="text-slate-400 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-1.5 font-display text-sm font-semibold text-white">
                      {inq.subject}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      From: {inq.name} ({inq.email})
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{inq.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
