import {Camera, Pencil} from 'lucide-react';
import type {UITranslations} from '../i18n/translations';
import type {AboutData} from '../types/portfolio';
import {getSafeAssetOrExternalUrl} from '../utils/urlSafety';
import ResilientImage from './ResilientImage';

interface AboutSectionProps {
  about: AboutData;
  t: UITranslations;
  canEdit: boolean;
  onEditAbout: () => void;
}

export default function AboutSection({about, t, canEdit, onEditAbout}: AboutSectionProps) {
  const safePhoto = getSafeAssetOrExternalUrl(about.photoUrl);
  const safeIllustration = getSafeAssetOrExternalUrl(about.illustrationUrl);
  const visualSrc = safePhoto || safeIllustration || '';

  return (
    <section id="about" className="border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-400">
              {t.sections.aboutKicker}
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-4xl">
              {about.headline}
            </h2>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={onEditAbout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-500/20 whitespace-nowrap shrink-0"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit About / Photo
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Narrative + Core Pillars */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
            <div className="space-y-4">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed text-slate-300">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h3 className="font-display text-sm font-semibold text-slate-100">
                Core Engineering &amp; Learning Pillars
              </h3>
              <div className="mt-3 divide-y divide-slate-800/80">
                {about.focusAreas.map((area) => (
                  <div key={area.id} className="py-3.5 first:pt-2 last:pb-1">
                    <p className="font-display text-sm font-semibold text-blue-300">{area.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 3D AI & Innovation Illustration or Owner Portrait Slot */}
          <div className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col justify-between overflow-hidden rounded-2xl p-3">
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-xl bg-[#070E22]">
                <ResilientImage
                  src={visualSrc}
                  alt={
                    safePhoto
                      ? 'Professional portrait of Jonnakuti Lakshmanudu'
                      : '3D geometric AI architecture representing Artificial Intelligence development and entrepreneurship'
                  }
                  title="AI Development, Innovation & Entrepreneurship"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050A18]/90 via-[#050A18]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div>
                    <p className="text-xs font-medium text-blue-300">
                      {safePhoto ? 'Founder & AI Developer' : 'AI · Innovation · Ventures'}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold text-white">
                      Central Tribal University of Andhra Pradesh
                    </p>
                  </div>

                  {canEdit && (
                    <button
                      type="button"
                      onClick={onEditAbout}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/40 bg-[#081024]/90 px-3 py-1.5 text-xs font-medium text-blue-200 hover:border-blue-300 whitespace-nowrap shrink-0"
                    >
                      <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                      {safePhoto ? 'Change Photo' : 'Upload Photo'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
