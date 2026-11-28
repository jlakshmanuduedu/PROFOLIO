import {ArrowUpRight, ExternalLink, Layers} from 'lucide-react';
import {motion} from 'motion/react';
import AqzoraXLogo from './AqzoraXLogo';
import ResilientImage from './ResilientImage';

interface FounderBrandSectionProps {
  founderIdentity?: string;
}

export default function FounderBrandSection({
  founderIdentity = 'Founder of AqzoraX',
}: FounderBrandSectionProps) {
  return (
    <section id="aqzorax" className="border-t border-slate-800/70 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.12}}
          transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="glass-panel overflow-hidden rounded-2xl border-blue-500/25 bg-gradient-to-br from-[#0B1733]/90 via-[#081024]/90 to-[#141033]/90 p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Copy & Founder Brand Identity */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-blue-300">
                <AqzoraXLogo className="h-5 w-5 shrink-0" />
                <span>{founderIdentity}</span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-3xl">
                AqzoraX AI Studio
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                AqzoraX is my flagship digital ecosystem bringing together AI tools, student productivity workflows, and practical software utilities in one cohesive workspace. Every solution reflects a builder-first commitment to clarity, privacy, and real-world utility.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://aqzorax.online/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A18]"
                >
                  <AqzoraXLogo className="h-4 w-4 brightness-150" />
                  <span>Visit AqzoraX</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0D162F]/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Layers className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  <span>Explore Ecosystem Projects</span>
                </a>
              </div>
            </div>

            {/* Right Live Platform Screenshot */}
            <div className="lg:col-span-5">
              <a
                href="https://aqzorax.online/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-xl border border-slate-700/70 bg-[#070E22] transition-colors hover:border-blue-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src="/src/assets/images/live_aqzorax.jpg"
                    alt="AqzoraX live platform interface"
                    title="AqzoraX Platform"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-slate-800/80 bg-[#070E20]/95 px-4 py-2.5 text-xs">
                  <span className="font-mono text-slate-300">aqzorax.online</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-blue-300 group-hover:text-blue-200">
                    Open Live Platform
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
