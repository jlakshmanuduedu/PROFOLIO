import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Plug,
  Sparkles,
  Terminal,
} from 'lucide-react';

interface SkillTechIconProps {
  skillName: string;
}

export default function SkillTechIcon({skillName}: SkillTechIconProps) {
  const key = skillName.trim().toLowerCase();

  // Python: sleek interlocking dual-serpent geometric emblem
  if (key === 'python') {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-300 shrink-0">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M12 3c-3 0-3.5 1.4-3.5 3v2h5v1H7c-2 0-3.5 1.3-3.5 3.8v1.4C3.5 16.5 4.8 18 7 18h1.5v-2.2c0-1.7 1.3-2.8 3.2-2.8h4.1c1.3 0 2.2-1 2.2-2.2V6c0-1.7-1.4-3-3.5-3H12Z" />
          <path d="M12 21c3 0 3.5-1.4 3.5-3v-2h-5v-1h6.5c2 0 3.5-1.3 3.5-3.8v-1.4C20.5 7.5 19.2 6 17 6h-1.5v2.2c0 1.7-1.3 2.8-3.2 2.8H8.2c-1.3 0-2.2 1-2.2 2.2V18c0 1.7 1.4 3 3.5 3H12Z" />
        </svg>
      </span>
    );
  }

  // C language: clean geometric hexagonal C emblem
  if (key === 'c') {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-300 shrink-0">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
          <path d="M15.2 9.2a4 4 0 1 0 0 5.6" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  // Java: crisp cup + steam architectural emblem
  if (key === 'java') {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-300 shrink-0">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 11h10v4a5 5 0 0 1-10 0v-4Z" />
          <path d="M16 12h1.5a2 2 0 0 1 0 4H16" />
          <path d="M9 4c0 1.5 1.5 2 1.5 3.5S9 9 9 9" />
          <path d="M13 4c0 1.5 1.5 2 1.5 3.5S13 9 13 9" />
          <path d="M5 20.5h12" />
        </svg>
      </span>
    );
  }

  // SQL
  if (key === 'sql' || key.includes('database')) {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-violet-500/25 bg-violet-500/10 text-violet-300 shrink-0">
        <Database className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }

  // Artificial Intelligence
  if (key === 'artificial intelligence' || key === 'ai') {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-300 shrink-0">
        <BrainCircuit className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }

  // Machine Learning
  if (key.includes('machine learning') || key === 'ml') {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-300 shrink-0">
        <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }

  // Generative AI / Google AI Studio
  if (key.includes('generative') || key.includes('ai studio')) {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/10 text-blue-300 shrink-0">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }

  // Web Development
  if (key.includes('web')) {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-300 shrink-0">
        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }

  // API Integration
  if (key.includes('api')) {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-300 shrink-0">
        <Plug className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }

  // GitHub
  if (key.includes('github') || key === 'git') {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-600/50 bg-slate-800/70 text-slate-200 shrink-0">
        <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }

  // Google Cloud
  if (key.includes('cloud')) {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-300 shrink-0">
        <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }

  // Generic technical fallback
  if (key.includes('script') || key.includes('cli')) {
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/60 text-slate-300 shrink-0">
        <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/60 text-blue-300 shrink-0">
      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
    </span>
  );
}
