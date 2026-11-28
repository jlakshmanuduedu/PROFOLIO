import {
  Award,
  ExternalLink,
  Image as ImageIcon,
  Medal,
  Pencil,
  Plus,
  Trash2,
  Trophy,
} from 'lucide-react';
import {motion} from 'motion/react';
import type {UITranslations} from '../i18n/translations';
import type {AchievementItem} from '../types/portfolio';
import {getSafeAssetOrExternalUrl} from '../utils/urlSafety';
import ResilientImage from './ResilientImage';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
  t: UITranslations;
  canEdit: boolean;
  onEditAchievement: (item: AchievementItem) => void;
  onAddAchievement: () => void;
  onDeleteAchievement: (id: string) => void;
}

export default function AchievementsSection({
  achievements,
  t,
  canEdit,
  onEditAchievement,
  onAddAchievement,
  onDeleteAchievement,
}: AchievementsSectionProps) {
  return (
    <section id="achievements" className="border-t border-slate-800/70 py-20">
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
              {t.sections.achievementsKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-4xl">
              {t.sections.achievementsTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Competition honors, national university presentations, industry interactions, and state-level sports representation. Approximate dates are marked clearly until verified.
            </p>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={onAddAchievement}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-500/20 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Achievement
            </button>
          )}
        </motion.div>

        {/* Premium Achievement Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, idx) => {
            const safeCertUrl = getSafeAssetOrExternalUrl(item.certificateUrl);
            const safePhotoUrl = getSafeAssetOrExternalUrl(item.photoUrl);
            const safeIllustrationUrl = getSafeAssetOrExternalUrl(item.illustrationUrl);
            const cardVisual = safePhotoUrl || safeIllustrationUrl;

            const isFirstTier = item.tier === 'first' || idx === 0;
            const isSecondTier = item.tier === 'second';

            const cardThemeClass = isFirstTier
              ? 'md:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#0D1A38]/85 via-[#0B152E]/80 to-[#171236]/80 hover:border-blue-500/40'
              : isSecondTier
              ? 'border-slate-300/30 bg-gradient-to-br from-[#121F3B]/90 via-[#162749]/85 to-[#0D1730]/90 hover:border-slate-200/50'
              : 'hover:border-blue-500/40';

            const iconWrapClass = isFirstTier
              ? 'border-blue-500/35 bg-blue-500/15 text-blue-300'
              : isSecondTier
              ? 'border-slate-300/40 bg-slate-200/10 text-slate-200'
              : 'border-violet-500/30 bg-violet-500/10 text-violet-300';

            return (
              <motion.article
                key={item.id}
                initial={{opacity: 0, y: 14}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.08}}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`glass-panel flex flex-col justify-between overflow-hidden rounded-2xl transition-colors duration-200 ${cardThemeClass}`}
              >
                <div>
                  {cardVisual && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800/70 bg-[#070E22]">
                      <ResilientImage
                        src={cardVisual}
                        alt={
                          safePhotoUrl
                            ? `${item.title} event photograph`
                            : `${item.title} 3D visual`
                        }
                        title={item.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#081024]/75 via-transparent to-transparent" />
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border shrink-0 ${iconWrapClass}`}
                        >
                          {isFirstTier ? (
                            <Trophy className="h-5 w-5" aria-hidden="true" />
                          ) : isSecondTier ? (
                            <Medal className="h-5 w-5 text-slate-200" aria-hidden="true" />
                          ) : (
                            <Award className="h-5 w-5" aria-hidden="true" />
                          )}
                        </div>
                        <div>
                          <p
                            className={`text-xs font-medium ${
                              isSecondTier ? 'text-slate-200' : 'text-blue-400'
                            }`}
                          >
                            {item.category}
                            <span className="mx-2 text-slate-600" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono text-slate-400">{item.year}</span>
                          </p>
                          <p className="text-xs text-slate-400">
                            {item.eventName}
                            {item.location ? ` · ${item.location}` : ''}
                          </p>
                        </div>
                      </div>

                      {canEdit && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onEditAchievement(item)}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0B142A] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-blue-400"
                          >
                            <Pencil className="h-3 w-3" aria-hidden="true" />
                            Edit
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${item.title}`}
                            onClick={() => onDeleteAchievement(item.id)}
                            className="rounded-md border border-slate-800 p-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-slate-50">
                      {item.title}
                    </h3>

                    <p
                      className={`mt-1.5 font-mono text-xs font-medium ${
                        isSecondTier ? 'text-sky-200' : 'text-violet-300'
                      }`}
                    >
                      {item.highlight}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>

                    {item.additionalExperience && (
                      <p className="mt-3 border-t border-slate-800/70 pt-3 text-xs leading-relaxed text-slate-300">
                        <span className="font-semibold text-blue-300">Additional Experience: </span>
                        {item.additionalExperience}
                      </p>
                    )}
                  </div>
                </div>

                {/* Private Admin-Only Footer Actions (certificates kept private) */}
                {canEdit && (
                  <div className="mx-6 mb-6 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-4 text-xs font-medium">
                    {safeCertUrl ? (
                      <a
                        href={safeCertUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 whitespace-nowrap"
                      >
                        Private Certificate
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onEditAchievement(item)}
                        className="inline-flex items-center gap-1 text-slate-400 hover:text-blue-300 whitespace-nowrap"
                      >
                        Upload Private Certificate
                      </button>
                    )}

                    <span className="text-slate-700" aria-hidden="true">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => onEditAchievement(item)}
                      className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-200 whitespace-nowrap"
                    >
                      <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      {safePhotoUrl ? 'Update Event Photo' : 'Upload Event Photo'}
                    </button>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Structured Achievement Timeline */}
        <div className="mt-14 glass-panel-subtle rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-50">
                Achievement Timeline
              </h3>
              <p className="text-xs text-slate-400">
                Chronological overview — approximate dates are noted as such until verified.
              </p>
            </div>
          </div>

          <div className="relative mt-6 pl-6">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-1.5 w-px bg-gradient-to-b from-blue-500/70 via-violet-500/50 to-slate-800"
            />
            <div className="space-y-5">
              {achievements.map((item) => (
                <div
                  key={`tl-${item.id}`}
                  className="relative flex flex-col justify-between gap-2 sm:flex-row sm:items-center"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 -left-[22px] h-2.5 w-2.5 rounded-full border bg-[#050A18] ${
                      item.tier === 'second' ? 'border-slate-300' : 'border-blue-400'
                    }`}
                  />
                  <div>
                    <p className="font-display text-sm font-semibold text-slate-100">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-400">
                      {item.eventName}
                      <span className="mx-2 text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span className={item.tier === 'second' ? 'text-sky-200' : 'text-blue-300'}>
                        {item.highlight}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs text-slate-400">{item.year}</span>
                    {canEdit && (
                      <button
                        type="button"
                        onClick={() => onEditAchievement(item)}
                        className="text-xs font-medium text-blue-400 hover:text-blue-300"
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
