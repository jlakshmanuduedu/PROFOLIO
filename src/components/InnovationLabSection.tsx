import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  Layers,
  Lightbulb,
  Pencil,
  Plus,
  Rocket,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useMemo, useState} from 'react';
import type {UITranslations} from '../i18n/translations';
import type {FutureConceptItem, ProjectItem, VisionData} from '../types/portfolio';
import {getSafeExternalUrl} from '../utils/urlSafety';
import ResilientImage from './ResilientImage';

interface InnovationLabSectionProps {
  concepts: FutureConceptItem[];
  projects?: ProjectItem[];
  vision?: VisionData;
  t: UITranslations;
  canEdit: boolean;
  onEditConcept: (concept: FutureConceptItem) => void;
  onAddConcept: () => void;
  onDeleteConcept: (id: string) => void;
  onEditVision?: () => void;
}

type RoadmapStage = 'current' | 'developing' | 'concepts' | 'vision';

export default function InnovationLabSection({
  concepts,
  projects = [],
  vision,
  t,
  canEdit,
  onEditConcept,
  onAddConcept,
  onDeleteConcept,
  onEditVision,
}: InnovationLabSectionProps) {
  const [activeStage, setActiveStage] = useState<RoadmapStage>('concepts');
  const [activeTabs, setActiveTabs] = useState<Record<string, 'problem' | 'solution' | 'vision'>>(
    {}
  );

  const currentProjects = useMemo(
    () => projects.filter((p) => p.stage === 'Submitted Project' || p.stage === 'Completed'),
    [projects]
  );

  const developingProjects = useMemo(
    () => projects.filter((p) => p.stage === 'Developing'),
    [projects]
  );

  const getActiveTab = (id: string) => activeTabs[id] || 'problem';

  const stages: {id: RoadmapStage; step: string; label: string; count?: number}[] = [
    {id: 'current', step: '01', label: 'Current Projects', count: currentProjects.length},
    {id: 'developing', step: '02', label: 'Under Development', count: developingProjects.length},
    {id: 'concepts', step: '03', label: 'Future Concepts', count: concepts.length},
    {id: 'vision', step: '04', label: 'Long-Term Vision'},
  ];

  return (
    <section id="innovation-lab" className="border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.12}}
          transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-semibold tracking-wider text-violet-400">
              {t.sections.innovationLabKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-4xl">
              {t.sections.innovationLabTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              {t.sections.innovationLabSubtitle}
            </p>
          </div>

          {canEdit && activeStage === 'concepts' && (
            <button
              type="button"
              onClick={onAddConcept}
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-300 transition-colors hover:bg-violet-500/20 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Future Concept
            </button>
          )}
        </motion.div>

        {/* Interactive 4-Stage Roadmap Selector */}
        <div
          role="tablist"
          aria-label="Innovation roadmap stages"
          className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stages.map((stage) => {
            const selected = activeStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveStage(stage.id)}
                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  selected
                    ? 'border-blue-500/60 bg-gradient-to-br from-[#0F2047] to-[#1A153E] text-white'
                    : 'border-slate-800/80 bg-[#081024]/80 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <div>
                  <p className="font-mono text-[11px] text-blue-400">STAGE {stage.step}</p>
                  <p className="mt-0.5 font-display text-sm font-semibold">{stage.label}</p>
                </div>
                {typeof stage.count === 'number' && (
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      selected ? 'text-blue-300' : 'text-slate-500'
                    }`}
                  >
                    {stage.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Stage 01 & Stage 02: Current Projects & Under Development */}
        {(activeStage === 'current' || activeStage === 'developing') && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {(activeStage === 'current' ? currentProjects : developingProjects).map((proj) => {
              const safeDemo = getSafeExternalUrl(proj.demoUrl);
              return (
                <article
                  key={`roadmap-${proj.id}`}
                  className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-blue-500/40"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-blue-300">
                        {proj.stage === 'Submitted Project' ? (
                          <Send className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                        ) : proj.stage === 'Completed' ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                        )}
                        <span>{proj.stage}</span>
                      </span>
                      {proj.eventOrSubmission && (
                        <span className="text-violet-300">{proj.eventOrSubmission}</span>
                      )}
                    </div>

                    <p className="mt-2.5 text-xs text-slate-400">{proj.category}</p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-50">
                      {proj.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {proj.details || proj.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-4 text-xs font-medium">
                    {safeDemo && (
                      <a
                        href={safeDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Open Live Site
                      </a>
                    )}
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
                    >
                      Inspect in Project Showcase
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Stage 03: Future Innovation Concepts */}
        {activeStage === 'concepts' && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {concepts.map((concept, index) => {
              const tab = getActiveTab(concept.id);

              return (
                <motion.article
                  key={concept.id}
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.08}}
                  transition={{duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1]}}
                  className="glass-panel flex flex-col overflow-hidden rounded-2xl border-violet-500/20 transition-colors hover:border-violet-400/45"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/70 bg-[#070E22]">
                    <ResilientImage
                      src={concept.imageUrl}
                      alt={`${concept.title} concept visualization`}
                      title={concept.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050A18]/80 via-transparent to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300">
                          <Compass className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                          {t.lab.futureConceptBadge}
                        </span>

                        {canEdit && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onEditConcept(concept)}
                              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0B142A] px-2 py-1 text-xs text-slate-200 hover:border-blue-400"
                            >
                              <Pencil className="h-3 w-3" aria-hidden="true" />
                              Edit
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${concept.title}`}
                              onClick={() => onDeleteConcept(concept.id)}
                              className="rounded-md border border-slate-800 p-1 text-slate-400 hover:border-rose-500/40 hover:text-rose-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>

                      <p className="mt-2 text-xs text-slate-400">{concept.category}</p>
                      <h3 className="mt-1 font-display text-xl font-bold text-slate-50">
                        {concept.title}
                      </h3>

                      {/* Problem / Proposed Solution / Future Vision Interactive Tabs */}
                      <div
                        role="tablist"
                        aria-label={`${concept.title} exploration tabs`}
                        className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-slate-800 bg-[#070E20] p-1"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={tab === 'problem'}
                          onClick={() => setActiveTabs((p) => ({...p, [concept.id]: 'problem'}))}
                          className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors ${
                            tab === 'problem'
                              ? 'bg-violet-600 text-white'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {t.lab.problem}
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={tab === 'solution'}
                          onClick={() => setActiveTabs((p) => ({...p, [concept.id]: 'solution'}))}
                          className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors ${
                            tab === 'solution'
                              ? 'bg-blue-600 text-white'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {t.lab.solution}
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={tab === 'vision'}
                          onClick={() => setActiveTabs((p) => ({...p, [concept.id]: 'vision'}))}
                          className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors ${
                            tab === 'vision'
                              ? 'bg-indigo-600 text-white'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {t.lab.vision}
                        </button>
                      </div>

                      <div className="mt-4 min-h-[104px] text-sm leading-relaxed text-slate-300">
                        {tab === 'problem' && (
                          <div className="space-y-1.5">
                            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300">
                              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                              {t.lab.problem}
                            </p>
                            <p>{concept.problem}</p>
                          </div>
                        )}
                        {tab === 'solution' && (
                          <div className="space-y-1.5">
                            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300">
                              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                              {t.lab.solution}
                            </p>
                            <p>{concept.proposedSolution}</p>
                          </div>
                        )}
                        {tab === 'vision' && (
                          <div className="space-y-1.5">
                            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300">
                              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                              {t.lab.vision}
                            </p>
                            <p>{concept.futureVision}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Stage 04: Long-Term Entrepreneurial Vision */}
        {activeStage === 'vision' && vision && (
          <div className="mt-8 glass-panel rounded-2xl bg-gradient-to-br from-[#0D1936]/85 via-[#0A1329]/80 to-[#171138]/80 p-7 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300">
                  <Rocket className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>Long-Term Entrepreneurial Vision</span>
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {vision.headline}
                </h3>
              </div>
              {canEdit && onEditVision && (
                <button
                  type="button"
                  onClick={onEditVision}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-300 hover:bg-blue-500/20"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit Vision
                </button>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-base leading-relaxed font-medium text-slate-100">
                  {vision.lead}
                </p>
                <p className="text-sm leading-relaxed text-slate-300">
                  {vision.ambitionStatement}
                </p>
              </div>
              <div className="border-t border-slate-800/80 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <p className="text-xs font-semibold tracking-wider text-slate-400">
                  Guiding Venture Principles
                </p>
                <ul className="mt-3 space-y-2.5">
                  {vision.principles.map((p, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-blue-400 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
