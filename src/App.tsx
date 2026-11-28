import {onAuthStateChanged, type User} from 'firebase/auth';
import {useCallback, useEffect, useRef, useState} from 'react';
import AboutSection from './components/AboutSection';
import AchievementsSection from './components/AchievementsSection';
import AdminWorkspace from './components/AdminWorkspace';
import ContactSection from './components/ContactSection';
import EditPortfolioModal, {type EditorModalTarget} from './components/EditPortfolioDrawer';
import EducationCertsSection from './components/EducationCertsSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import FounderBrandSection from './components/FounderBrandSection';
import HeroSection from './components/HeroSection';
import InnovationLabSection from './components/InnovationLabSection';
import LakshmanuduAIChat from './components/LakshmanuduAIChat';
import Navbar from './components/Navbar';
import NeuralBackground from './components/NeuralBackground';
import ProjectsSection from './components/ProjectsSection';
import ResumeModal from './components/ResumeModal';
import SkillsSection from './components/SkillsSection';
import VisionSection from './components/VisionSection';
import {DEFAULT_PORTFOLIO} from './data/defaultPortfolio';
import {auth, isOwnerUser} from './firebase';
import {TRANSLATIONS} from './i18n/translations';
import {fetchPublicPortfolio, saveOwnerPortfolio} from './services/portfolioStore';
import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  FutureConceptItem,
  LanguageCode,
  PortfolioData,
  ProjectItem,
} from './types/portfolio';

function isAdminPath(): boolean {
  if (typeof window === 'undefined') return false;
  const cleanPath = window.location.pathname.replace(/\/+$/, '');
  return cleanPath === '/admin' || window.location.hash === '#/admin';
}

function mergeWithDefaults(candidate: Partial<PortfolioData> | null | undefined): PortfolioData {
  if (!candidate || typeof candidate !== 'object') return DEFAULT_PORTFOLIO;

  const defaultAchMap = new Map(DEFAULT_PORTFOLIO.achievements.map((a) => [a.id, a]));
  const mergedAchievements = Array.isArray(candidate.achievements)
    ? candidate.achievements.map((a) => ({
        ...a,
        illustrationUrl:
          a.illustrationUrl ||
          defaultAchMap.get(a.id)?.illustrationUrl ||
          '/src/assets/images/achievement_stage_network_1795841913167.jpg',
      }))
    : DEFAULT_PORTFOLIO.achievements;

  const defaultCertMap = new Map(DEFAULT_PORTFOLIO.certifications.map((c) => [c.id, c]));
  const mergedCerts = Array.isArray(candidate.certifications)
    ? candidate.certifications.map((c) => ({
        ...c,
        imageUrl: c.imageUrl || defaultCertMap.get(c.id)?.imageUrl || '',
      }))
    : DEFAULT_PORTFOLIO.certifications;

  const defaultProjMap = new Map(DEFAULT_PORTFOLIO.projects.map((p) => [p.id, p]));
  const legacyDefaultImages = new Set([
    '/src/assets/images/project_krishigreen_1795841380009.jpg',
    '/src/assets/images/project_mediguard_ai_1795841379496.jpg',
    '/src/assets/images/project_aqzorax_studio_1795840144995.jpg',
  ]);
  const mergedProjects = Array.isArray(candidate.projects)
    ? candidate.projects.map((p) => {
        const def = defaultProjMap.get(p.id);
        const shouldUseLiveDefault = !p.imageUrl || legacyDefaultImages.has(p.imageUrl);
        return {
          ...p,
          imageUrl: shouldUseLiveDefault && def ? def.imageUrl : p.imageUrl,
          demoUrl: p.demoUrl || (p.id === 'proj-aqzorax-studio' && def ? def.demoUrl : p.demoUrl),
        };
      })
    : DEFAULT_PORTFOLIO.projects;

  const mergedSkillCategories = Array.isArray(candidate.skillCategories)
    ? candidate.skillCategories.map((cat) => ({
        ...cat,
        skills: (cat.skills || []).map((sk) =>
          typeof sk.percent === 'number' ? {id: sk.id, name: sk.name} : sk
        ),
      }))
    : DEFAULT_PORTFOLIO.skillCategories;

  const cleanPlaceholderText = (val: string | undefined, fallback: string) => {
    if (!val) return fallback;
    if (
      val.includes('Add Exact Event Name') ||
      val.includes('Add Year') ||
      val.includes('Add Forum') ||
      val.includes('Add State Championship') ||
      val.includes('Add School') ||
      val.includes('Add Passing Year') ||
      val.includes('click Edit to add dates') ||
      val.includes('Edit to add batch years')
    ) {
      return fallback;
    }
    return val;
  };

  const sanitizedAchievements = mergedAchievements.map((a) => {
    const def = defaultAchMap.get(a.id);
    return {
      ...a,
      eventName: cleanPlaceholderText(a.eventName, def?.eventName || a.eventName),
      year: cleanPlaceholderText(a.year, def?.year || 'Date Unspecified'),
    };
  });

  const defaultExpMap = new Map(DEFAULT_PORTFOLIO.experiences.map((e) => [e.id, e]));
  const mergedExperiences = Array.isArray(candidate.experiences)
    ? candidate.experiences
        .filter(
          (e) =>
            !(
              e.id === 'exp-other' &&
              e.description?.includes('Placeholder entry ready for future hackathons')
            )
        )
        .map((e) => {
          const def = defaultExpMap.get(e.id);
          return {
            ...e,
            timeframe: cleanPlaceholderText(e.timeframe, def?.timeframe || 'Date Unspecified'),
          };
        })
    : DEFAULT_PORTFOLIO.experiences;

  const defaultEduMap = new Map(DEFAULT_PORTFOLIO.education.map((e) => [e.id, e]));
  const mergedEducation = Array.isArray(candidate.education)
    ? candidate.education.map((e) => {
        const def = defaultEduMap.get(e.id);
        return {
          ...e,
          institution: cleanPlaceholderText(e.institution, def?.institution || e.institution),
          timeframe: cleanPlaceholderText(e.timeframe, def?.timeframe || 'Date Unspecified'),
        };
      })
    : DEFAULT_PORTFOLIO.education;

  return {
    ...DEFAULT_PORTFOLIO,
    ...candidate,
    hero: {
      ...DEFAULT_PORTFOLIO.hero,
      ...(candidate.hero || {}),
      heroImage:
        candidate.hero?.heroImage &&
        candidate.hero.heroImage !== '/src/assets/images/hero_ai_ecosystem_1795840145378.jpg'
          ? candidate.hero.heroImage
          : DEFAULT_PORTFOLIO.hero.heroImage,
    },
    about: {
      ...DEFAULT_PORTFOLIO.about,
      ...(candidate.about || {}),
      illustrationUrl:
        candidate.about?.illustrationUrl || DEFAULT_PORTFOLIO.about.illustrationUrl,
    },
    achievements: sanitizedAchievements,
    skillCategories: mergedSkillCategories,
    projects: mergedProjects,
    futureConcepts: Array.isArray(candidate.futureConcepts)
      ? candidate.futureConcepts
      : DEFAULT_PORTFOLIO.futureConcepts,
    vision: candidate.vision || DEFAULT_PORTFOLIO.vision,
    experiences: mergedExperiences,
    education: mergedEducation,
    certifications: mergedCerts,
    contact: {
      ...DEFAULT_PORTFOLIO.contact,
      ...(candidate.contact || {}),
      phone: candidate.contact?.phone || DEFAULT_PORTFOLIO.contact.phone,
      whatsapp: candidate.contact?.whatsapp || DEFAULT_PORTFOLIO.contact.whatsapp,
    },
    footer: candidate.footer || DEFAULT_PORTFOLIO.footer,
  };
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(DEFAULT_PORTFOLIO);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [adminRoute, setAdminRoute] = useState<boolean>(isAdminPath);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [editorTarget, setEditorTarget] = useState<EditorModalTarget>(null);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [saveError, setSaveError] = useState<string | null>(null);

  const hasLocalEditsRef = useRef(false);
  const t = TRANSLATIONS[language];
  const isAuthenticatedOwner = isOwnerUser(user);

  // Sync route on browser back/forward
  useEffect(() => {
    const syncRoute = () => setAdminRoute(isAdminPath());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  // Monitor Firebase Auth session only when on /admin route (or sign-out resets)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Hydrate canonical portfolio content from Firestore on boot & route switch
  useEffect(() => {
    let active = true;
    fetchPublicPortfolio()
      .then((cloudPortfolio) => {
        if (active && cloudPortfolio && !hasLocalEditsRef.current) {
          setPortfolio(mergeWithDefaults(cloudPortfolio));
        }
      })
      .catch(() => {
        // Fallback to DEFAULT_PORTFOLIO cleanly
      });
    return () => {
      active = false;
    };
  }, [adminRoute]);

  // Persist owner edits automatically to Firestore when authenticated on /admin
  const persistToCloud = useCallback(
    async (dataToSave: PortfolioData) => {
      if (!isAuthenticatedOwner || !user) return;
      setSaveState('saving');
      setSaveError(null);
      try {
        await saveOwnerPortfolio(dataToSave, user.uid);
        setSaveState('saved');
      } catch (err) {
        setSaveState('error');
        setSaveError(err instanceof Error ? err.message : 'Unable to save to database.');
      }
    },
    [isAuthenticatedOwner, user]
  );

  useEffect(() => {
    if (!hasLocalEditsRef.current || !isAuthenticatedOwner || !user) return;
    setSaveState('saving');
    const timer = setTimeout(() => {
      void persistToCloud(portfolio);
    }, 450);
    return () => clearTimeout(timer);
  }, [portfolio, isAuthenticatedOwner, user, persistToCloud]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setEditorTarget(null);
        setShowResumeModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateToPublic = () => {
    window.history.pushState({}, '', '/');
    setAdminRoute(false);
    setEditorTarget(null);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const applyOwnerPortfolioUpdate = (updater: (prev: PortfolioData) => PortfolioData) => {
    if (!isAuthenticatedOwner) return;
    hasLocalEditsRef.current = true;
    setPortfolio(updater);
  };

  const handleUpdateSkillLabel = (categoryId: string, skillId: string, label: string) => {
    applyOwnerPortfolioUpdate((prev) => ({
      ...prev,
      skillCategories: prev.skillCategories.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              skills: cat.skills.map((sk) =>
                sk.id === skillId
                  ? {id: sk.id, name: sk.name, ...(label.trim() ? {level: label} : {})}
                  : sk
              ),
            }
          : cat
      ),
    }));
  };

  const handleAddSkill = (categoryId: string, name: string, percentOrLabel?: number | string) => {
    const label = typeof percentOrLabel === 'string' ? percentOrLabel.trim() : '';
    applyOwnerPortfolioUpdate((prev) => ({
      ...prev,
      skillCategories: prev.skillCategories.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              skills: [
                ...cat.skills,
                {
                  id: `sk_${Date.now()}`,
                  name,
                  ...(label ? {level: label} : {}),
                },
              ],
            }
          : cat
      ),
    }));
  };

  const handleDeleteSkill = (categoryId: string, skillId: string) => {
    applyOwnerPortfolioUpdate((prev) => ({
      ...prev,
      skillCategories: prev.skillCategories.map((cat) =>
        cat.id === categoryId
          ? {...cat, skills: cat.skills.filter((sk) => sk.id !== skillId)}
          : cat
      ),
    }));
  };

  const handleSaveAchievement = (achievement: AchievementItem) => {
    applyOwnerPortfolioUpdate((prev) => {
      const exists = prev.achievements.some((a) => a.id === achievement.id);
      return {
        ...prev,
        achievements: exists
          ? prev.achievements.map((a) => (a.id === achievement.id ? achievement : a))
          : [...prev.achievements, achievement],
      };
    });
  };

  const handleDeleteAchievement = (id: string) => {
    applyOwnerPortfolioUpdate((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }));
  };

  const handleSaveProject = (project: ProjectItem) => {
    applyOwnerPortfolioUpdate((prev) => {
      const exists = prev.projects.some((p) => p.id === project.id);
      return {
        ...prev,
        projects: exists
          ? prev.projects.map((p) => (p.id === project.id ? project : p))
          : [...prev.projects, project],
      };
    });
  };

  const handleDeleteProject = (id: string) => {
    applyOwnerPortfolioUpdate((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const handleSaveConcept = (concept: FutureConceptItem) => {
    applyOwnerPortfolioUpdate((prev) => {
      const exists = prev.futureConcepts.some((c) => c.id === concept.id);
      return {
        ...prev,
        futureConcepts: exists
          ? prev.futureConcepts.map((c) => (c.id === concept.id ? concept : c))
          : [...prev.futureConcepts, concept],
      };
    });
  };

  const handleDeleteConcept = (id: string) => {
    applyOwnerPortfolioUpdate((prev) => ({
      ...prev,
      futureConcepts: prev.futureConcepts.filter((c) => c.id !== id),
    }));
  };

  const handleSaveExperience = (item: ExperienceItem) => {
    applyOwnerPortfolioUpdate((prev) => {
      const exists = prev.experiences.some((e) => e.id === item.id);
      return {
        ...prev,
        experiences: exists
          ? prev.experiences.map((e) => (e.id === item.id ? item : e))
          : [...prev.experiences, item],
      };
    });
  };

  const handleDeleteExperience = (id: string) => {
    applyOwnerPortfolioUpdate((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((e) => e.id !== id),
    }));
  };

  const handleSaveEducation = (edu: EducationItem) => {
    applyOwnerPortfolioUpdate((prev) => {
      const exists = prev.education.some((item) => item.id === edu.id);
      return {
        ...prev,
        education: exists
          ? prev.education.map((item) => (item.id === edu.id ? edu : item))
          : [...prev.education, edu],
      };
    });
  };

  const handleDeleteEducation = (id: string) => {
    applyOwnerPortfolioUpdate((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id),
    }));
  };

  const handleSaveCertification = (cert: CertificationItem) => {
    applyOwnerPortfolioUpdate((prev) => {
      const exists = prev.certifications.some((c) => c.id === cert.id);
      return {
        ...prev,
        certifications: exists
          ? prev.certifications.map((c) => (c.id === cert.id ? cert : c))
          : [...prev.certifications, cert],
      };
    });
  };

  const handleDeleteCertification = (id: string) => {
    applyOwnerPortfolioUpdate((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  const currentEducation =
    portfolio.education.find((e) => e.id === 'edu-ctuap' || e.status === 'Current Education') ||
    portfolio.education[portfolio.education.length - 1];

  // Private Admin Route (/admin)
  if (adminRoute) {
    return (
      <>
        <AdminWorkspace
          user={user}
          authReady={authReady}
          portfolio={portfolio}
          language={language}
          t={t}
          saveState={saveState}
          saveError={saveError}
          onChangeLanguage={setLanguage}
          onNavigatePublic={navigateToPublic}
          onOpenEditorTarget={(target) => {
            if (isAuthenticatedOwner) setEditorTarget(target);
          }}
          onDeleteAchievement={handleDeleteAchievement}
          onDeleteProject={handleDeleteProject}
          onDeleteConcept={handleDeleteConcept}
          onDeleteExperience={handleDeleteExperience}
          onDeleteEducation={handleDeleteEducation}
          onDeleteCertification={handleDeleteCertification}
          onUpdateSkillLabel={handleUpdateSkillLabel}
          onAddSkill={handleAddSkill}
          onDeleteSkill={handleDeleteSkill}
          onUpdateResumeUpload={(name, dataUrl) => {
            applyOwnerPortfolioUpdate((prev) => ({
              ...prev,
              customResumeName: name || undefined,
              customResumeDataUrl: dataUrl || undefined,
            }));
          }}
          onImportPortfolio={(imported) => {
            applyOwnerPortfolioUpdate(() => mergeWithDefaults(imported));
          }}
          onResetPortfolio={() => {
            applyOwnerPortfolioUpdate(() => DEFAULT_PORTFOLIO);
          }}
          onOpenResume={() => setShowResumeModal(true)}
          onForceSave={() => {
            void persistToCloud(portfolio);
          }}
        />

        {showResumeModal && (
          <ResumeModal portfolio={portfolio} onClose={() => setShowResumeModal(false)} />
        )}

        {isAuthenticatedOwner && (
          <EditPortfolioModal
            target={editorTarget}
            portfolio={portfolio}
            onClose={() => setEditorTarget(null)}
            onUpdateHero={(hero) => applyOwnerPortfolioUpdate((prev) => ({...prev, hero}))}
            onUpdateAbout={(about) => applyOwnerPortfolioUpdate((prev) => ({...prev, about}))}
            onSaveAchievement={handleSaveAchievement}
            onUpdateVision={(vision) => applyOwnerPortfolioUpdate((prev) => ({...prev, vision}))}
            onUpdateContact={(contact) => applyOwnerPortfolioUpdate((prev) => ({...prev, contact}))}
            onSaveProject={handleSaveProject}
            onSaveConcept={handleSaveConcept}
            onSaveExperience={handleSaveExperience}
            onSaveEducation={handleSaveEducation}
            onSaveCertification={handleSaveCertification}
          />
        )}
      </>
    );
  }

  // Strictly Public Portfolio Website (Zero admin/edit controls)
  const noop = () => {};

  return (
    <div className="min-h-screen bg-[#050A18] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <NeuralBackground />
      <Navbar brandName={portfolio.hero.name} t={t} />

      <main id="main-content" className="no-print">
        <HeroSection
          hero={portfolio.hero}
          education={currentEducation}
          language={language}
          t={t}
          canEdit={false}
          onChangeLanguage={setLanguage}
          onOpenResume={() => setShowResumeModal(true)}
        />

        <AboutSection
          about={portfolio.about}
          t={t}
          canEdit={false}
          onEditAbout={noop}
        />

        <AchievementsSection
          achievements={portfolio.achievements}
          t={t}
          canEdit={false}
          onEditAchievement={noop}
          onAddAchievement={noop}
          onDeleteAchievement={noop}
        />

        <SkillsSection
          categories={portfolio.skillCategories}
          t={t}
          canEdit={false}
          onAddSkill={noop}
          onDeleteSkill={noop}
        />

        <ProjectsSection
          projects={portfolio.projects}
          t={t}
          canEdit={false}
          onEditProject={noop}
          onAddProject={noop}
          onDeleteProject={noop}
        />

        <FounderBrandSection founderIdentity={portfolio.hero.founderIdentity} />

        <InnovationLabSection
          concepts={portfolio.futureConcepts}
          projects={portfolio.projects}
          vision={portfolio.vision}
          t={t}
          canEdit={false}
          onEditConcept={noop}
          onAddConcept={noop}
          onDeleteConcept={noop}
        />

        <VisionSection
          vision={portfolio.vision}
          t={t}
          canEdit={false}
          onEditVision={noop}
        />

        <ExperienceSection
          experiences={portfolio.experiences}
          t={t}
          canEdit={false}
          onEditExperience={noop}
          onAddExperience={noop}
          onDeleteExperience={noop}
        />

        <EducationCertsSection
          education={portfolio.education}
          certifications={portfolio.certifications}
          t={t}
          canEdit={false}
          onEditEducation={noop}
          onAddEducation={noop}
          onDeleteEducation={noop}
          onEditCertification={noop}
          onAddCertification={noop}
          onDeleteCertification={noop}
        />

        <ContactSection
          contact={portfolio.contact}
          t={t}
          canEdit={false}
          onEditContact={noop}
        />
      </main>

      <Footer
        name={portfolio.hero.name}
        footer={portfolio.footer}
        contact={portfolio.contact}
      />

      {showResumeModal && (
        <ResumeModal portfolio={portfolio} onClose={() => setShowResumeModal(false)} />
      )}

      <LakshmanuduAIChat portfolio={portfolio} language={language} t={t} />
    </div>
  );
}
