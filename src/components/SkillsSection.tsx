import {Plus, Trash2} from 'lucide-react';
import {useState} from 'react';
import type {UITranslations} from '../i18n/translations';
import type {SkillCategory} from '../types/portfolio';
import SkillTechIcon from './SkillTechIcon';

interface SkillsSectionProps {
  categories: SkillCategory[];
  t: UITranslations;
  canEdit: boolean;
  onUpdateSkillLabel?: (categoryId: string, skillId: string, label: string) => void;
  onUpdateSkillLevel?: (categoryId: string, skillId: string, percent: number) => void;
  onAddSkill: (categoryId: string, name: string, percentOrLabel?: number | string) => void;
  onDeleteSkill: (categoryId: string, skillId: string) => void;
}

export default function SkillsSection({
  categories,
  t,
  canEdit,
  onUpdateSkillLabel,
  onAddSkill,
  onDeleteSkill,
}: SkillsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [addingToCategory, setAddingToCategory] = useState<string | null>(null);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLabel, setNewSkillLabel] = useState('');

  const visibleCategories =
    activeFilter === 'all' ? categories : categories.filter((c) => c.id === activeFilter);

  const handleAddSubmit = (categoryId: string) => {
    const trimmed = newSkillName.trim();
    if (!trimmed) return;
    onAddSkill(categoryId, trimmed, newSkillLabel.trim());
    setNewSkillName('');
    setNewSkillLabel('');
    setAddingToCategory(null);
  };

  return (
    <section id="skills" className="border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-400">
              {t.sections.skillsKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-4xl">
              {t.sections.skillsTitle}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              {canEdit
                ? 'Organize verified skills by category or attach optional verified credential labels.'
                : 'Organized across core programming languages, AI/ML foundations, web engineering, and developer platforms.'}
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#081024] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                activeFilter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  activeFilter === cat.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Category Grid — Organized Category Cards without arbitrary percentage bars */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category) => (
            <div key={category.id} className="glass-panel rounded-2xl p-6">
              <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-50">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{category.subtitle}</p>
                </div>

                {canEdit && (
                  <button
                    type="button"
                    onClick={() =>
                      setAddingToCategory(addingToCategory === category.id ? null : category.id)
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-blue-500/40 bg-blue-500/10 px-2.5 py-1.5 text-xs font-medium text-blue-300 hover:bg-blue-500/20 whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add Skill
                  </button>
                )}
              </div>

              {canEdit && addingToCategory === category.id && (
                <div className="mt-4 rounded-xl border border-slate-700/70 bg-[#070E20] p-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        Skill Name
                      </label>
                      <input
                        type="text"
                        value={newSkillName}
                        onChange={(e) => setNewSkillName(e.target.value)}
                        placeholder="e.g. PyTorch"
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0B142B] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300">
                        Verified Label (optional)
                      </label>
                      <input
                        type="text"
                        value={newSkillLabel}
                        onChange={(e) => setNewSkillLabel(e.target.value)}
                        placeholder="Leave blank unless verified"
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0B142B] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setAddingToCategory(null)}
                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-slate-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddSubmit(category.id)}
                      className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      Save Skill
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#070F23]/80 px-4 py-3 transition-colors hover:border-blue-500/35"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <SkillTechIcon skillName={skill.name} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-100">
                          {skill.name}
                        </p>
                        {canEdit && onUpdateSkillLabel ? (
                          <input
                            type="text"
                            aria-label={`Verified label for ${skill.name}`}
                            value={skill.level || ''}
                            onChange={(e) =>
                              onUpdateSkillLabel(category.id, skill.id, e.target.value)
                            }
                            placeholder="Optional verified label"
                            className="mt-1 w-full rounded border border-slate-800 bg-[#050A18] px-2 py-0.5 text-[11px] text-slate-300 placeholder:text-slate-600 focus:border-blue-400 focus:outline-none"
                          />
                        ) : (
                          skill.level && (
                            <p className="mt-0.5 truncate text-xs text-blue-300">
                              {skill.level}
                            </p>
                          )
                        )}
                      </div>
                    </div>

                    {canEdit && (
                      <button
                        type="button"
                        aria-label={`Remove ${skill.name}`}
                        onClick={() => onDeleteSkill(category.id, skill.id)}
                        className="rounded p-1 text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400 shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                ))}

                {category.skills.length === 0 && (
                  <p className="col-span-full py-4 text-sm text-slate-500">
                    No skills listed in this category yet.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
