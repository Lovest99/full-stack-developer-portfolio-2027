import { ArrowRight, ArrowUpRight, Command, FileText } from 'lucide-react';
import {
  CAPABILITIES,
  EXPERIENCE_ROLES,
  FIELD_NOTES,
  HIRING_SNAPSHOT,
  PROFILE,
  PROJECTS,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import { TypewriterText } from '../components/TypewriterText';
import { InteractiveToolkit } from '../components/InteractiveToolkit';

interface HomePageProps {
  onNavigate: (to: string) => void;
  onOpenCV: () => void;
  onOpenSearch: () => void;
}

const HERO_TYPING_PHRASES = [
  'Working systems.',
  'Full-stack products.',
  'Inspectable AI tools.',
  'Dependable backends.',
];

const SNAPSHOT_ROUTES: Record<string, string> = {
  '01': '/about',
  '02': '/work',
  '03': '/engineering',
  '04': '/lab/analytico',
};

const MARQUEE_PHRASES = [
  'Product → System → Result',
  'Built in Bulawayo · Working Globally',
  'Full-Stack Products',
  'Workflow Automation',
  'Data Systems',
  'Lead Software Engineer',
];

export function HomePage({ onNavigate, onOpenCV, onOpenSearch }: HomePageProps) {
  const analytico = PROJECTS[0];
  const secondaryPair = PROJECTS.slice(1, 3);
  const journeyPreview = EXPERIENCE_ROLES.slice(0, 2);

  return (
    <div>
      {/* 1. Chiaroscuro Obsidian Split Hero + Interactive Hiring Manager Snapshot */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 bg-[#090C11] text-slate-100 obsidian-grid">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8 min-w-0">
              <div className="space-y-5">
                <p className="text-xs font-mono text-slate-400 flex flex-wrap items-center gap-2">
                  <span className="text-[#34D399] font-medium">
                    {PROFILE.availability}
                  </span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>{PROFILE.location}</span>
                </p>

                <h1 className="font-display text-[clamp(2.5rem,4.4vw,4.05rem)] font-bold leading-[1.06] tracking-tight [text-wrap:balance]">
                  <span className="heading-gradient-dark block">
                    {PROFILE.heroHeadline}
                  </span>
                  <span className="font-serif italic font-normal block min-h-[1.18em]">
                    <TypewriterText
                      phrases={HERO_TYPING_PHRASES}
                      className="heading-gradient-accent"
                    />
                  </span>
                </h1>

                <p className="text-base text-slate-300 leading-[1.7] max-w-xl">
                  {PROFILE.heroLead}
                </p>

                <p className="text-xs font-mono text-slate-400 flex flex-wrap items-center gap-2">
                  <span>Full-stack products</span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>Workflow automation</span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>Data systems</span>
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/work')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    <span>Explore the work</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-white bg-[#0D1117] border border-slate-700 hover:border-slate-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    <span>Discuss a role</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Hiring Manager Fast Actions */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
                  <a
                    href={PROFILE.cvPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#38BDF8] transition-colors py-1.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    <FileText
                      className="w-3.5 h-3.5 text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <span>Download Public CV (PDF)</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenCV}
                    className="hover:text-white transition-colors cursor-pointer py-1.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    Read CV in browser
                  </button>

                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer py-1.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    <Command className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Search (⌘K)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Bright Cheteni Alabaster Studio Plinth inside Obsidian Hero */}
            <div className="lg:col-span-6">
              <div className="h-80 sm:h-[440px] lg:h-full min-h-[390px] rounded-2xl overflow-hidden border border-slate-700/80 bg-[#F8FAFC] flex flex-col justify-between shadow-2xl">
                <div className="relative flex-1 min-h-0 flex items-end justify-center px-4 pt-6 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:18px_18px] bg-[#F8FAFC] overflow-hidden">
                  <ResilientImage
                    src={PROFILE.portraitImage}
                    alt={PROFILE.portraitAlt}
                    title={PROFILE.name}
                    className="relative z-10 w-full h-full max-h-[385px] object-contain object-bottom"
                  />
                </div>
                <div className="px-5 py-3.5 border-t border-slate-800 bg-[#0D1117] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white">
                    {PROFILE.name} · {PROFILE.shortRole}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="font-mono text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer py-1"
                  >
                    Full background →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Interactive Hiring Manager Snapshot Strip */}
          <div className="mt-12 pt-8 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HIRING_SNAPSHOT.map((item) => {
              const target = SNAPSHOT_ROUTES[item.index] || '/about';
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => onNavigate(target)}
                  className="group text-left p-5 rounded-xl bg-[#0D1117] border border-slate-800 hover:border-[#38BDF8]/60 hover:bg-[#111827] transition-all duration-150 space-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="text-[#38BDF8]">
                      {item.index}. {item.label}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#38BDF8] transition-opacity"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-display text-lg font-bold text-white group-hover:text-[#93C5FD] transition-colors">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-400 leading-relaxed">
                    {item.detail}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="border-y border-slate-800 bg-[#0D1117] py-3.5 overflow-hidden select-none"
      >
        <div className="flex whitespace-nowrap w-max animate-marquee text-xs font-mono text-slate-400">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              {MARQUEE_PHRASES.map((phrase) => (
                <span
                  key={`${dup}-${phrase}`}
                  className="inline-flex items-center gap-8"
                >
                  <span>{phrase}</span>
                  <span className="text-[#38BDF8]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 01. Selected Work · Asymmetric Bento Showcase on Crisp Alabaster Surface */}
      <section className="py-20 sm:py-24 bg-[#F8FAFC] text-[#090C11]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono text-[#2563EB] font-semibold">
                01. Selected Work · Proof &amp; Interactive Systems
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight heading-gradient [text-wrap:balance]">
                The work, with the evidence.
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                Inspect the interactive Web Worker CSV lab, visit a live client
                website at mist.co.zw, and review an independent frontend
                architecture.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
            >
              <span>Full project index ({PROJECTS.length})</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Bento Row 1: Full-width Obsidian Feature Card for Analytico */}
          <div className="rounded-2xl bg-[#090C11] text-slate-100 border border-slate-800 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 tabular-nums">
                  <span className="text-[#38BDF8] font-semibold">
                    {analytico.index} · {analytico.domain}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#34D399]">{analytico.stage}</span>
                  <span aria-hidden="true">·</span>
                  <span>Interactive Local Demo</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold heading-gradient-dark">
                  {analytico.title} — {analytico.tagline}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                  {analytico.summary} Built on an isolated Web Worker with a 5 MB
                  file ceiling, 20,000-row limit, and explicit first-to-last +
                  ±2σ rules.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/lab/analytico')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                >
                  <span>Launch Analytico Lab</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(`/work/${analytico.slug}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-200 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                >
                  <span>Read case study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/engineering')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>Test boundary simulator →</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-800 min-h-[240px]">
              <ProjectCardVisual project={analytico} />
            </div>
          </div>

          {/* Bento Row 2: Mist Corporate Services + LifeOS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryPair.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onNavigate(`/work/${project.slug}`)}
                className="group text-left bg-white border border-slate-200 hover:border-[#2563EB] rounded-2xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  {project.image ? (
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      title={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <ProjectCardVisual project={project} />
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                      <span>{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.domain}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#0D9488] font-semibold">
                        {project.stage}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#090C11] group-hover:text-[#2563EB] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-serif italic text-slate-600">
                      {project.tagline}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#2563EB]">
                    <span>
                      {project.caseStudy.liveUrl
                        ? 'Open case study & mist.co.zw link'
                        : 'View case study'}
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 02. Capabilities & Interactive 14-Icon Stack Proof */}
      <section className="py-20 sm:py-24 bg-white text-[#090C11] border-y border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-mono text-[#2563EB] font-semibold">
                  02. Capabilities · Built Across the Whole Product
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight heading-gradient [text-wrap:balance]">
                  Strategy, interaction and implementation belong in the same
                  conversation.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/capabilities')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 py-1"
              >
                <span>Explore full capabilities</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 rounded-2xl divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-[#F8FAFC]">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.index}
                  className="p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <div className="text-xs font-mono text-[#2563EB] font-semibold">
                      {cap.index} {cap.kicker}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#090C11]">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {cap.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(cap.ctaRoute)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline underline-offset-4 cursor-pointer w-fit py-1"
                  >
                    <span>{cap.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 14-Icon Stack Proof Explorer */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-bold text-[#090C11]">
                  Interactive stack proof — click any tool to inspect usage.
                </h3>
                <p className="text-sm text-slate-600">
                  Technology is a set of decisions, not a badge collection.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/engineering')}
                className="text-xs font-semibold text-[#2563EB] hover:underline underline-offset-4 cursor-pointer py-1"
              >
                Inspect engineering boundaries →
              </button>
            </div>

            <InteractiveToolkit onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* 03. Journey & Field Notes Preview */}
      <section className="py-20 sm:py-24 bg-[#F8FAFC] text-[#090C11]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-mono text-[#2563EB] font-semibold">
                03. The Journey · 2020 → Now
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight heading-gradient [text-wrap:balance]">
                A path built in parallel.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Computer Science at NUST gave me the fundamentals. Independent
                client and product work under Webspect AI &amp; Dev taught me to
                ship. Leading engineering at Sichel Technologies taught me how
                to make systems dependable with a team.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] rounded-lg transition-colors cursor-pointer min-h-[42px]"
              >
                <span>Read full background &amp; 4 roles</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {journeyPreview.map((role) => (
                <div
                  key={role.organization}
                  className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 tabular-nums">
                    <span className="text-[#2563EB] font-semibold">
                      {role.stage}
                    </span>
                    <span>{role.period}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#090C11]">
                    {role.role} · {role.organization}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {role.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Field Notes Teaser */}
          <div className="pt-12 border-t border-slate-200 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#2563EB] font-semibold">
                  04. Field Notes
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold heading-gradient">
                  Thinking in public.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/notes')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline underline-offset-4 cursor-pointer py-1"
              >
                <span>Read all field notes</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FIELD_NOTES.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => onNavigate(`/notes#${note.id}`)}
                  className="group text-left p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#2563EB] flex flex-col justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-mono text-slate-500">
                      {note.index} · {note.category}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#090C11] group-hover:text-[#2563EB] transition-colors">
                      {note.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {note.summary}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#2563EB]">
                    Read note →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
