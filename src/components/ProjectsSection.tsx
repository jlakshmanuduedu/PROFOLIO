import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Code2,
  ExternalLink,
  Globe,
  Layers,
  Pencil,
  Plus,
  Search,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useMemo, useState} from 'react';
import type {UITranslations} from '../i18n/translations';
import type {ProjectDomain, ProjectItem, ProjectStage} from '../types/portfolio';
import {getSafeExternalUrl} from '../utils/urlSafety';
import ResilientImage from './ResilientImage';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  t: UITranslations;
  canEdit: boolean;
  onEditProject: (project: ProjectItem) => void;
  onAddProject: () => void;
  onDeleteProject: (id: string) => void;
}

const DOMAIN_FILTERS: ('All' | ProjectDomain)[] = [
  'All',
  'AI',
  'Healthcare',
  'Agriculture',
  'Education',
  'Sustainability',
];

function StageIndicator({stage}: {stage: ProjectStage}) {
  if (stage === 'Submitted Project') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
        <Send className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
        <span>Submitted Project</span>
      </span>
    );
  }
  if (stage === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
        <span>Completed</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300">
      <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
      <span>Developing</span>
    </span>
  );
}

const STAGE_FILTERS: ('All' | ProjectStage)[] = [
  'All',
  'Completed',
  'Submitted Project',
  'Developing',
];

export default function ProjectsSection({
  projects,
  t,
  canEdit,
  onEditProject,
  onAddProject,
  onDeleteProject,
}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<'All' | ProjectDomain>('All');
  const [stageFilter, setStageFilter] = useState<'All' | ProjectStage>('All');

  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesDomain =
        domainFilter === 'All' || (project.domains || []).includes(domainFilter);
      const matchesStage = stageFilter === 'All' || project.stage === stageFilter;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        (project.eventOrSubmission || '').toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q);
      return matchesDomain && matchesStage && matchesQuery;
    });
  }, [projects, searchQuery, domainFilter, stageFilter]);

  return (
    <section id="projects" className="border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.12}}
          transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-400">
              {t.sections.projectsKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-4xl">
              {t.sections.projectsTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              {t.sections.projectsSubtitle}
            </p>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={onAddProject}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-500/20 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Project
            </button>
          )}
        </motion.div>

        {/* Interactive Explorer Controls: Search + Domain Filter */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.sections.searchPlaceholder}
              aria-label="Search projects"
              className="w-full rounded-xl border border-slate-800 bg-[#081024] py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#081024] p-1"
          >
            {DOMAIN_FILTERS.map((domain) => (
              <button
                key={domain}
                type="button"
                role="tab"
                aria-selected={domainFilter === domain}
                onClick={() => setDomainFilter(domain)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  domainFilter === domain
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {domain === 'All' ? 'All Domains' : domain}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Status Tabs + Link to Future Concepts */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/70 pb-4">
          <div
            role="tablist"
            aria-label="Filter projects by development status"
            className="flex flex-wrap items-center gap-1.5"
          >
            {STAGE_FILTERS.map((stage) => (
              <button
                key={stage}
                type="button"
                role="tab"
                aria-selected={stageFilter === stage}
                onClick={() => setStageFilter(stage)}
                className={`rounded-lg border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  stageFilter === stage
                    ? 'border-blue-500/50 bg-blue-500/15 text-blue-200'
                    : 'border-slate-800/80 bg-[#081024]/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {stage === 'All' ? 'All Statuses' : stage}
              </button>
            ))}
          </div>

          <a
            href="#innovation-lab"
            className="inline-flex items-center gap-1 text-xs font-medium text-violet-300 transition-colors hover:text-violet-200"
          >
            <span>Explore Future Concepts separately</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Project Cards Grid */}
        {visibleProjects.length === 0 ? (
          <div className="glass-panel mt-10 rounded-2xl p-10 text-center">
            <p className="text-sm text-slate-300">
              No projects match your current search or filter selection.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setDomainFilter('All');
                setStageFilter('All');
              }}
              className="mt-3 text-xs font-semibold text-blue-400 hover:text-blue-300"
            >
              Reset search &amp; filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleProjects.map((project, index) => {
              const safeGithub = getSafeExternalUrl(project.githubUrl);
              const safeDemo = getSafeExternalUrl(project.demoUrl);
              const safeDocs = getSafeExternalUrl(project.docsUrl);

              return (
                <motion.article
                  key={project.id}
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.08}}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="glass-panel group flex flex-col overflow-hidden rounded-2xl transition-colors duration-200 hover:border-blue-500/40"
                >
                  {/* Visual Container — consistent 16:10 ratio for live website screenshots */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-800/70 bg-[#070E22] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <ResilientImage
                      src={project.imageUrl}
                      alt={`${project.title} live preview screenshot`}
                      title={project.title}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050A18]/65 via-transparent to-transparent" />
                  </button>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <StageIndicator stage={project.stage} />
                          {project.eventOrSubmission && (
                            <>
                              <span className="text-slate-600" aria-hidden="true">
                                ·
                              </span>
                              <span className="font-medium text-violet-300">
                                {project.eventOrSubmission}
                              </span>
                            </>
                          )}
                        </div>

                        {canEdit && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onEditProject(project)}
                              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0B142A] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-blue-400"
                            >
                              <Pencil className="h-3 w-3" aria-hidden="true" />
                              Edit
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${project.title}`}
                              onClick={() => onDeleteProject(project.id)}
                              className="rounded-md border border-slate-800 p-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>

                      <p className="mt-2.5 text-xs font-medium text-blue-400">{project.category}</p>

                      <h3 className="mt-1.5 font-display text-xl font-bold text-slate-50 sm:text-2xl">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-left transition-colors hover:text-blue-300 focus-visible:outline-none focus-visible:underline"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {project.summary}
                      </p>

                      {project.technologies.length > 0 && (
                        <p className="mt-4 font-mono text-xs text-slate-400">
                          {project.technologies.join(' · ')}
                        </p>
                      )}
                    </div>

                    {/* Action Links */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4 text-xs font-medium">
                      <div className="flex flex-wrap items-center gap-3">
                        {safeDemo && (
                          <>
                            <a
                              href={safeDemo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              Live Demo
                            </a>

                            <button
                              type="button"
                              onClick={() => setPreviewProject(project)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-500/20 whitespace-nowrap shrink-0"
                            >
                              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                              Preview
                            </button>
                          </>
                        )}

                        {safeGithub && (
                          <a
                            href={safeGithub}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
                          >
                            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                            GitHub
                          </a>
                        )}

                        {safeDocs && (
                          <a
                            href={safeDocs}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            Docs
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-blue-300 whitespace-nowrap shrink-0"
                      >
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Overview Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#0A1329] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project overview"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <StageIndicator stage={selectedProject.stage} />
              {selectedProject.eventOrSubmission && (
                <>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-medium text-violet-300">
                    {selectedProject.eventOrSubmission}
                  </span>
                </>
              )}
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-slate-400">{selectedProject.category}</span>
            </div>

            <h3 id="project-modal-title" className="mt-2 font-display text-2xl font-bold text-white">
              {selectedProject.title}
            </h3>

            <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-800 bg-[#070E22]">
              <ResilientImage
                src={selectedProject.imageUrl}
                alt={`${selectedProject.title} preview`}
                title={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {selectedProject.details || selectedProject.summary}
            </p>

            {selectedProject.technologies.length > 0 && (
              <div className="mt-5 border-t border-slate-800 pt-4">
                <p className="text-xs font-medium text-slate-400">Technologies</p>
                <p className="mt-1 font-mono text-xs text-slate-200">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
              <div className="flex flex-wrap items-center gap-3">
                {getSafeExternalUrl(selectedProject.demoUrl) && (
                  <>
                    <a
                      href={getSafeExternalUrl(selectedProject.demoUrl) || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Live Demo
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        const target = selectedProject;
                        setSelectedProject(null);
                        setPreviewProject(target);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 hover:bg-violet-500/20"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Preview Website
                    </button>
                  </>
                )}

                {getSafeExternalUrl(selectedProject.githubUrl) && (
                  <a
                    href={getSafeExternalUrl(selectedProject.githubUrl) || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-blue-400"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    GitHub Repo
                  </a>
                )}

                {getSafeExternalUrl(selectedProject.docsUrl) && (
                  <a
                    href={getSafeExternalUrl(selectedProject.docsUrl) || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-blue-400"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Documentation
                  </a>
                )}
              </div>

              {canEdit && (
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedProject;
                    setSelectedProject(null);
                    onEditProject(target);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-blue-400"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit Project
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Live Website Iframe Preview Modal */}
      {previewProject && getSafeExternalUrl(previewProject.demoUrl) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="glass-panel flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#0A1329]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-3.5">
              <div>
                <h3 id="preview-modal-title" className="font-display text-base font-bold text-white">
                  {previewProject.title} — Live Website Preview
                </h3>
                <p className="font-mono text-xs text-slate-400">
                  {getSafeExternalUrl(previewProject.demoUrl)}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={getSafeExternalUrl(previewProject.demoUrl) || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  Open in New Tab
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  aria-label="Close live preview"
                  onClick={() => setPreviewProject(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-[#050A18]">
              <iframe
                title={`${previewProject.title} live website preview`}
                src={getSafeExternalUrl(previewProject.demoUrl) || ''}
                className="h-full w-full border-0 bg-white"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="border-t border-slate-800 bg-[#070E20] px-5 py-2.5 text-xs text-slate-400">
              If the external host restricts embedded frames, click &ldquo;Open in New Tab&rdquo; above to view the deployed application directly.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
