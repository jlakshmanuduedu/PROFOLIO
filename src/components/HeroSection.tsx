import {ArrowRight, ArrowUpRight, Download, Globe, Mail, Pencil} from 'lucide-react';
import {motion} from 'motion/react';
import type {UITranslations} from '../i18n/translations';
import type {EducationItem, HeroData, LanguageCode} from '../types/portfolio';
import AqzoraXLogo from './AqzoraXLogo';
import ResilientImage from './ResilientImage';

interface HeroSectionProps {
  hero: HeroData;
  education?: EducationItem;
  language: LanguageCode;
  t: UITranslations;
  canEdit?: boolean;
  onChangeLanguage: (lang: LanguageCode) => void;
  onOpenResume: () => void;
  onEditHero?: () => void;
}

const AQZORAX_URL = 'https://aqzorax.online/';

function FounderIdentityLine({identity}: {identity: string}) {
  const match = identity.match(/(.*?)(AqzoraX)(.*)/i);
  const prefix = match ? match[1] : `${identity.trim()} `;
  const brandWord = match ? match[2] : '';
  const suffix = match ? match[3] : '';

  return (
    <div className="mt-3 flex items-center gap-2.5 text-sm sm:text-[0.95rem]">
      <AqzoraXLogo className="h-4 w-4 shrink-0" />
      <p className="font-medium tracking-wide text-slate-300">
        {brandWord ? (
          <>
            <span>{prefix}</span>
            <a
              href={AQZORAX_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-1 rounded-md border border-violet-400/30 bg-violet-500/10 px-2 py-0.5 font-display font-semibold text-violet-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-blue-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>{brandWord}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-blue-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-200"
                aria-hidden="true"
              />
            </a>
            <span>{suffix}</span>
          </>
        ) : (
          <a
            href={AQZORAX_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-display font-semibold text-violet-200 underline decoration-violet-400/40 underline-offset-4 transition-all duration-200 hover:text-white hover:decoration-blue-400"
          >
            <span>{identity}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-blue-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        )}
      </p>
    </div>
  );
}

export default function HeroSection({
  hero,
  education,
  language,
  t,
  canEdit = false,
  onChangeLanguage,
  onOpenResume,
  onEditHero,
}: HeroSectionProps) {
  const founderIdentity = hero.founderIdentity?.trim() || 'Founder of AqzoraX';

  return (
    <section id="top" className="relative pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clear Visual & Typographic Hierarchy */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <h1 className="font-display text-4xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
              {hero.name}
            </h1>

            <p className="mt-3 text-base font-semibold tracking-wide text-blue-400 sm:text-lg">
              {hero.professionalTitle}
            </p>

            <FounderIdentityLine identity={founderIdentity} />

            <p className="mt-6 max-w-2xl font-display text-xl font-bold tracking-tight bg-gradient-to-r from-blue-300 via-slate-100 to-violet-300 bg-clip-text text-transparent sm:text-2xl lg:text-[1.7rem] lg:leading-[1.25]">
              {hero.headline}
            </p>

            <p className="mt-4 max-w-2xl text-[0.98rem] leading-[1.75] text-slate-300 sm:text-[1.04rem]">
              {hero.intro}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A18]"
              >
                {t.hero.viewProjects}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0D162F]/80 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-blue-400/50 hover:bg-[#121F42] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                {t.hero.resumeCentre}
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-5 py-3 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-violet-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Mail className="h-4 w-4 text-violet-400" aria-hidden="true" />
                {t.hero.contactMe}
              </a>
            </div>

            {/* Language Switch */}
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-800/70 pt-5 text-xs text-slate-400">
              <div className="inline-flex items-center gap-2">
                <Globe className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span className="text-slate-400">{t.hero.languageLabel}:</span>
                <div
                  role="group"
                  aria-label="Language selector"
                  className="inline-flex rounded-lg border border-slate-800 bg-[#081024] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('en')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      language === 'en'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('te')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      language === 'te'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    తెలుగు
                  </button>
                </div>
              </div>

              {canEdit && onEditHero && (
                <>
                  <span className="text-slate-700" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={onEditHero}
                    className="inline-flex items-center gap-1.5 font-medium text-blue-300 hover:text-blue-200 whitespace-nowrap shrink-0"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit Hero
                  </button>
                </>
              )}
            </div>
          </motion.div>

          {/* Right Column: Matching-height Glassmorphic Visual Frame */}
          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative h-full min-h-[300px] overflow-hidden rounded-2xl p-3">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#070E22]">
                <ResilientImage
                  src={hero.heroImage}
                  alt="Abstract dark obsidian and cobalt neural lattice representing AI engineering"
                  title={hero.brandEcosystem}
                  className="h-full w-full object-cover lg:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050A18]/90 via-[#050A18]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-medium tracking-wide text-blue-300">
                    Ecosystem &amp; Innovation
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-white">
                    {hero.brandEcosystem}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Institutional Summary Strip below the split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-800/80 rounded-xl border border-slate-800/80 bg-[#081024]/75 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">{t.hero.academicTrack}</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-slate-100">
              {education?.degree || 'B.Sc. Honours in Artificial Intelligence'}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">{t.hero.university}</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-slate-100">
              CTUAP, Andhra Pradesh, India
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">{t.hero.flagshipEcosystem}</p>
            <a
              href={AQZORAX_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 font-display text-sm font-semibold text-blue-300 transition-colors hover:text-white"
            >
              <span>AqzoraX AI Studio</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">{t.hero.direction}</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-slate-100">
              AI, Product Innovation &amp; Ventures
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
