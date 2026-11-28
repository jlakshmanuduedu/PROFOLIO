import {Download, FileCheck2, Printer, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import type {PortfolioData} from '../types/portfolio';
import {getSafeAssetOrExternalUrl} from '../utils/urlSafety';

interface ResumeModalProps {
  portfolio: PortfolioData;
  onClose: () => void;
}

type ResumeTrack = 'all' | 'ai' | 'software' | 'innovation';

const TRACK_LABELS: Record<ResumeTrack, string> = {
  all: 'Full Portfolio Resume',
  ai: 'AI & ML Track',
  software: 'Software Development Track',
  innovation: 'Innovation & Entrepreneurship Track',
};

export default function ResumeModal({portfolio, onClose}: ResumeModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [track, setTrack] = useState<ResumeTrack>('all');

  const safeUploadedResume = getSafeAssetOrExternalUrl(portfolio.customResumeDataUrl);

  const filteredContent = useMemo(() => {
    const allSkills = portfolio.skillCategories;
    const allProjects = portfolio.projects;

    if (track === 'ai') {
      return {
        headline: 'AI Developer | Artificial Intelligence Student',
        skills: allSkills.filter((c) =>
          ['cat-aiml', 'cat-programming', 'cat-tools'].includes(c.id)
        ),
        projects: allProjects.filter(
          (p) => p.domains.includes('AI') || p.domains.includes('Healthcare')
        ),
        achievements: portfolio.achievements,
      };
    }

    if (track === 'software') {
      return {
        headline: 'Software & Full-Stack Developer | B.Sc. Honours AI Student',
        skills: allSkills.filter((c) =>
          ['cat-programming', 'cat-dev', 'cat-tools'].includes(c.id)
        ),
        projects: allProjects.filter((p) =>
          ['proj-aqzorax-studio', 'proj-doctor-patient-one', 'proj-personal-dev', 'proj-mediguard-ai'].includes(
            p.id
          )
        ),
        achievements: portfolio.achievements.filter((a) =>
          ['ach-jaipur-dpo', 'ach-ideathon-centurion', 'ach-sdg-bengaluru'].includes(a.id)
        ),
      };
    }

    if (track === 'innovation') {
      return {
        headline: 'Innovator | Aspiring Tech Entrepreneur | AI Developer',
        skills: allSkills,
        projects: allProjects.filter(
          (p) =>
            p.domains.includes('Agriculture') ||
            p.domains.includes('Sustainability') ||
            p.domains.includes('Healthcare') ||
            p.id === 'proj-aqzorax-studio'
        ),
        achievements: portfolio.achievements,
      };
    }

    return {
      headline: portfolio.hero.professionalTitle,
      skills: allSkills,
      projects: allProjects,
      achievements: portfolio.achievements,
    };
  }, [portfolio, track]);

  const handleDownloadTxt = async () => {
    setDownloading(true);
    try {
      const payload = {
        name: portfolio.hero.name,
        title: filteredContent.headline,
        trackLabel: TRACK_LABELS[track],
        email: portfolio.contact.email,
        linkedin: portfolio.contact.linkedin,
        summary: portfolio.hero.intro,
        education: [...portfolio.education]
          .reverse()
          .map(
            (e) =>
              `${e.degree} — ${e.institution}${e.board ? ` (${e.board})` : ''}${
                e.score ? ` · ${e.score}` : ''
              } | ${e.timeframe}`
          )
          .join('\n'),
        skills: filteredContent.skills.map(
          (cat) => `${cat.title}: ${cat.skills.map((s) => s.name).join(', ')}`
        ),
        projects: filteredContent.projects.map(
          (p) =>
            `${p.title} [${p.stage}${p.eventOrSubmission ? ` · ${p.eventOrSubmission}` : ''}]: ${
              p.summary
            }`
        ),
        experience: [
          ...filteredContent.achievements.map(
            (a) => `Achievement — ${a.title} (${a.highlight}, ${a.year}): ${a.description}`
          ),
          ...portfolio.experiences.map(
            (ex) => `${ex.title} — ${ex.organization}: ${ex.description}`
          ),
        ],
      };

      const res = await fetch('/api/resume', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to generate resume');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${portfolio.hero.name.replace(/\s+/g, '_')}_${track}_Resume.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-panel relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-[#0A1329]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print space-y-3 border-b border-slate-800 px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 id="resume-modal-title" className="font-display text-lg font-bold text-white">
                Smart Resume Centre
              </h2>
              <p className="text-xs text-slate-400">
                Select a specialized resume track, preview PDF layout, or download directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {safeUploadedResume && (
                <a
                  href={safeUploadedResume}
                  download={portfolio.customResumeName || 'Jonnakuti_Lakshmanudu_Resume.pdf'}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20"
                >
                  <FileCheck2 className="h-3.5 w-3.5" />
                  Uploaded PDF
                </a>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3.5 py-2 text-xs font-semibold text-slate-100 hover:border-blue-400"
              >
                <Printer className="h-3.5 w-3.5 text-blue-400" />
                Print / Save PDF
              </button>
              <button
                type="button"
                disabled={downloading}
                onClick={handleDownloadTxt}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-60"
              >
                <Download className="h-3.5 w-3.5" />
                {downloading ? 'Preparing...' : 'Download (.txt)'}
              </button>
              <button
                type="button"
                aria-label="Close resume centre"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Resume Category Switcher */}
          <div
            role="tablist"
            aria-label="Resume track categories"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#070E20] p-1"
          >
            {(['all', 'ai', 'software', 'innovation'] as ResumeTrack[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={track === key}
                onClick={() => setTrack(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  track === key ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {key === 'all'
                  ? 'Full Resume'
                  : key === 'ai'
                  ? 'Artificial Intelligence'
                  : key === 'software'
                  ? 'Software Development'
                  : 'Innovation & Ventures'}
              </button>
            ))}
          </div>
        </div>

        {/* Printable Document Preview */}
        <div className="print-only-resume overflow-y-auto bg-white p-8 text-slate-900 sm:p-10">
          <div className="border-b border-slate-200 pb-5">
            <h1 className="font-display text-2xl font-bold text-slate-950">
              {portfolio.hero.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-blue-700">{filteredContent.headline}</p>
            <p className="mt-2 text-xs text-slate-600">
              {[
                portfolio.contact.email,
                portfolio.contact.phone,
                portfolio.contact.location,
                portfolio.contact.linkedin,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>

          <div className="mt-5">
            <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">Summary</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{portfolio.hero.intro}</p>
          </div>

          <div className="mt-5">
            <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">Education</h3>
            <div className="mt-2 space-y-2.5">
              {[...portfolio.education].reverse().map((edu) => (
                <div key={edu.id}>
                  <p className="text-sm font-semibold text-slate-900">
                    {edu.degree} — {edu.institution}
                    {edu.score ? ` (${edu.score})` : ''}
                  </p>
                  <p className="text-xs text-slate-600">
                    {[edu.board, edu.location, edu.timeframe].filter(Boolean).join(' · ')}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-700">{edu.highlights}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Achievements &amp; Honors
            </h3>
            <div className="mt-2 space-y-1.5">
              {filteredContent.achievements.map((ach) => (
                <p key={ach.id} className="text-xs text-slate-700">
                  <span className="font-semibold text-slate-900">{ach.title}</span> ({ach.highlight} ·{' '}
                  {ach.year}): {ach.description}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Technical Skills
            </h3>
            <div className="mt-2 space-y-1.5">
              {filteredContent.skills.map((cat) => (
                <p key={cat.id} className="text-xs text-slate-700">
                  <span className="font-semibold text-slate-900">{cat.title}: </span>
                  {cat.skills.map((s) => s.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">Projects</h3>
            <div className="mt-2 space-y-2.5">
              {filteredContent.projects.map((proj) => (
                <div key={proj.id}>
                  <p className="text-sm font-semibold text-slate-900">
                    {proj.title}{' '}
                    <span className="text-xs font-normal text-slate-500">
                      [{proj.stage}
                      {proj.eventOrSubmission ? ` · ${proj.eventOrSubmission}` : ''}]
                    </span>
                  </p>
                  <p className="text-xs leading-relaxed text-slate-700">{proj.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
