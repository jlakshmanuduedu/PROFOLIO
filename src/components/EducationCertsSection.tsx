import {BookOpen, ExternalLink, FileText, GraduationCap, Pencil, Plus, Trash2} from 'lucide-react';
import {motion} from 'motion/react';
import type {UITranslations} from '../i18n/translations';
import type {CertificationItem, EducationItem} from '../types/portfolio';
import {getSafeAssetOrExternalUrl} from '../utils/urlSafety';

interface EducationCertsSectionProps {
  education: EducationItem[];
  certifications?: CertificationItem[];
  t: UITranslations;
  canEdit: boolean;
  onEditEducation: (item: EducationItem) => void;
  onAddEducation: () => void;
  onDeleteEducation: (id: string) => void;
  onEditCertification?: (item: CertificationItem) => void;
  onAddCertification?: () => void;
  onDeleteCertification?: (id: string) => void;
}

export default function EducationCertsSection({
  education,
  t,
  canEdit,
  onEditEducation,
  onAddEducation,
  onDeleteEducation,
}: EducationCertsSectionProps) {
  return (
    <section id="education" className="border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Academic Background Timeline (Certificates remain strictly private in Admin) */}
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.12}}
          transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-400">
              {t.sections.educationKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-4xl">
              {t.sections.educationTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Academic timeline from secondary school through B.Sc. Honours in Artificial Intelligence.
            </p>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={onAddEducation}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-500/20 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Academic Entry
            </button>
          )}
        </motion.div>

        <div className="relative mt-10 pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-1.5 w-px bg-gradient-to-b from-slate-700 via-blue-500/60 to-violet-500/70 sm:left-2.5 lg:hidden"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {education.map((edu, index) => {
              const safeMarksheet = getSafeAssetOrExternalUrl(edu.marksheetUrl);
              const safeCert = getSafeAssetOrExternalUrl(edu.certificateUrl);
              const isCurrent =
                edu.status === 'Current Education' || index === education.length - 1;

              return (
                <motion.article
                  key={edu.id}
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.1}}
                  transition={{duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1]}}
                  className={`glass-panel relative flex flex-col justify-between rounded-2xl p-6 transition-colors duration-200 ${
                    isCurrent
                      ? 'border-blue-500/35 bg-gradient-to-br from-[#0D1A38]/85 via-[#0B152E]/80 to-[#161135]/80'
                      : 'hover:border-slate-700'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-7 -left-[22px] h-2.5 w-2.5 rounded-full border bg-[#050A18] sm:-left-[27px] lg:hidden ${
                      isCurrent ? 'border-blue-400' : 'border-slate-500'
                    }`}
                  />

                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border shrink-0 ${
                            isCurrent
                              ? 'border-blue-500/35 bg-blue-500/15 text-blue-300'
                              : 'border-slate-700/80 bg-[#0A132A] text-violet-300'
                          }`}
                        >
                          {isCurrent ? (
                            <GraduationCap className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <BookOpen className="h-5 w-5" aria-hidden="true" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-blue-400">
                            <span>{edu.status || 'Completed'}</span>
                            {edu.board && (
                              <>
                                <span className="mx-2 text-slate-600" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-slate-300">{edu.board}</span>
                              </>
                            )}
                          </p>
                          <p className="font-mono text-xs text-slate-400">{edu.timeframe}</p>
                        </div>
                      </div>

                      {canEdit && (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            aria-label={`Edit ${edu.degree}`}
                            onClick={() => onEditEducation(edu)}
                            className="rounded-md border border-slate-700 bg-[#0B142A] p-1.5 text-slate-200 hover:border-blue-400"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          {education.length > 1 && (
                            <button
                              type="button"
                              aria-label={`Delete ${edu.degree}`}
                              onClick={() => onDeleteEducation(edu.id)}
                              className="rounded-md border border-slate-800 p-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-slate-50">
                      {edu.degree}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-blue-300">{edu.institution}</p>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span>{edu.location}</span>
                      {edu.score && (
                        <>
                          <span className="text-slate-600" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono font-semibold text-violet-300 tabular-nums">
                            Score: {edu.score}
                          </span>
                        </>
                      )}
                    </div>

                    <p className="mt-4 border-t border-slate-800/80 pt-3 text-sm leading-relaxed text-slate-300">
                      {edu.highlights}
                    </p>
                  </div>

                  {/* Private Admin-Only Document Links */}
                  {canEdit && (
                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4 text-xs font-medium">
                      {safeMarksheet && (
                        <a
                          href={safeMarksheet}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 whitespace-nowrap"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          Private Marksheet
                        </a>
                      )}
                      {safeCert && (
                        <a
                          href={safeCert}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-violet-300 hover:text-violet-200 whitespace-nowrap"
                        >
                          Private Certificate
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {!safeMarksheet && !safeCert && (
                        <button
                          type="button"
                          onClick={() => onEditEducation(edu)}
                          className="text-slate-400 hover:text-blue-300"
                        >
                          Attach Private Marksheet / Certificate
                        </button>
                      )}
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
