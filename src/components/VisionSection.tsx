import {Compass, Lightbulb, Pencil, Rocket, Sprout} from 'lucide-react';
import {motion} from 'motion/react';
import type {UITranslations} from '../i18n/translations';
import type {VisionData} from '../types/portfolio';

interface VisionSectionProps {
  vision: VisionData;
  t: UITranslations;
  canEdit: boolean;
  onEditVision: () => void;
}

export default function VisionSection({vision, t, canEdit, onEditVision}: VisionSectionProps) {
  return (
    <section id="vision" className="border-t border-slate-800/70 py-20">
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
              {t.sections.visionKicker}
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-4xl">
              {vision.headline}
            </h2>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={onEditVision}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-500/20 whitespace-nowrap shrink-0"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Vision Section
            </button>
          )}
        </motion.div>

        {/* Main Editorial Split Card */}
        <motion.div
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.1}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="glass-panel mt-10 rounded-2xl bg-gradient-to-br from-[#0D1936]/85 via-[#0A1329]/80 to-[#171138]/80 p-7 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300">
                <Rocket className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>From Builder to Founder</span>
              </div>
              <p className="mt-4 text-lg leading-relaxed font-medium text-slate-100">
                {vision.lead}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {vision.ambitionStatement}
              </p>
            </div>

            <div className="border-t border-slate-800/80 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-xs font-semibold tracking-wider text-slate-400">
                Guiding Venture Principles
              </p>
              <ul className="mt-4 space-y-3.5">
                {vision.principles.map((principle, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-200">
                    <span className="mt-1 font-mono text-xs font-semibold text-blue-400 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* 4 Impact Domains */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vision.pillars.map((pillar, index) => {
            const Icon =
              index === 0
                ? Lightbulb
                : index === 1
                ? Compass
                : index === 2
                ? Sprout
                : Rocket;

            return (
              <motion.div
                key={pillar.id}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.1}}
                transition={{duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1]}}
                className="glass-panel rounded-2xl p-6 transition-colors hover:border-violet-500/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-violet-300">{pillar.domain}</span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold text-slate-50">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
