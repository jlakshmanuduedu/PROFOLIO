import {Pencil, Plus, Trash2} from 'lucide-react';
import type {UITranslations} from '../i18n/translations';
import type {ExperienceItem} from '../types/portfolio';

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
  t: UITranslations;
  canEdit: boolean;
  onEditExperience: (item: ExperienceItem) => void;
  onAddExperience: () => void;
  onDeleteExperience: (id: string) => void;
}

export default function ExperienceSection({
  experiences,
  t,
  canEdit,
  onEditExperience,
  onAddExperience,
  onDeleteExperience,
}: ExperienceSectionProps) {
  return (
    <section id="experience" className="border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-400">
              {t.sections.experienceKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-4xl">
              {t.sections.experienceTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Campus technology activities, student ambassador programs, and cloud learning milestones.
            </p>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={onAddExperience}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-500/20 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Timeline Entry
            </button>
          )}
        </div>

        {/* Clean Vertical Timeline without thick left card borders */}
        <div className="relative mt-12 pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-px bg-gradient-to-b from-blue-500/60 via-violet-500/40 to-slate-800 sm:left-2.5"
          />

          <div className="space-y-6">
            {experiences.map((item) => (
              <div key={item.id} className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[22px] h-2.5 w-2.5 rounded-full border border-blue-400 bg-[#050A18] sm:-left-[27px]"
                />

                <div className="glass-panel rounded-2xl p-6 transition-colors hover:border-slate-700">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-400">
                        <span className="font-medium text-blue-300">{item.category}</span>
                        <span className="mx-2 text-slate-600" aria-hidden="true">
                          ·
                        </span>
                        <span>{item.organization}</span>
                        <span className="mx-2 text-slate-600" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-slate-400">{item.timeframe}</span>
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-50">
                        {item.title}
                      </h3>
                    </div>

                    {canEdit && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEditExperience(item)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0B142A] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-blue-400"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${item.title}`}
                          onClick={() => onDeleteExperience(item.id)}
                          className="rounded-md border border-slate-800 p-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
