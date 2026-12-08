import { ArrowRight, ArrowUpRight, Command, FileText } from 'lucide-react';
import {
  CAPABILITIES,
  EXPERIENCE_ROLES,
  FIELD_NOTES,
  HIRING_SNAPSHOT,
  PROFILE,
  PROJECTS,
  TOOLKIT,
} from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import { TypewriterText } from '../components/TypewriterText';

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
  const featuredThree = PROJECTS.slice(0, 3);
  const journeyPreview = EXPERIENCE_ROLES.slice(0, 2);

  return (
    <div>
      {/* 1. Split Hero + Interactive Hiring Manager Snapshot */}
      <section className="pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8 min-w-0">
              <div className="space-y-5">
                <p className="text-xs font-mono text-[#6E7378] flex flex-wrap items-center gap-2">
                  <span className="text-[#15191D] font-medium">
                    {PROFILE.availability}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.location}</span>
                </p>

                <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.9rem)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]">
                  <span className="heading-gradient block">
                    {PROFILE.heroHeadline}
                  </span>
                  <span className="font-serif italic font-normal block min-h-[1.18em]">
                    <TypewriterText
                      phrases={HERO_TYPING_PHRASES}
                      className="heading-gradient-accent"
                    />
                  </span>
                </h1>

                <p className="text-base text-[#5A6067] leading-[1.68] max-w-xl">
                  {PROFILE.heroLead}
                </p>

                <p className="text-xs font-mono text-[#6E7378] flex flex-wrap items-center gap-2">
                  <span>Full-stack products</span>
                  <span aria-hidden="true">·</span>
                  <span>Workflow automation</span>
                  <span aria-hidden="true">·</span>
                  <span>Data systems</span>
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/work')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E63D6]"
                  >
                    <span>Explore the work</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#15191D] bg-white border border-[#DFDDD6] hover:border-[#15191D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E63D6]"
                  >
                    <span>Discuss a role</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Hiring Manager Fast Actions */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#5A6067]">
                  <a
                    href={PROFILE.cvPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#15191D] hover:text-[#2E63D6] transition-colors py-1.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E63D6]"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#2E63D6]" aria-hidden="true" />
                    <span>Download Public CV (PDF)</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenCV}
                    className="hover:text-[#2E63D6] transition-colors cursor-pointer py-1.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E63D6]"
                  >
                    Read CV in browser
                  </button>

                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="inline-flex items-center gap-1 hover:text-[#2E63D6] transition-colors cursor-pointer py-1.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E63D6]"
                  >
                    <Command className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Search (⌘K)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Bright Cheteni Portrait Pedestal */}
            <div className="lg:col-span-6">
              <div className="h-80 sm:h-[430px] lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-[#DFDDD6] bg-white flex flex-col justify-between shadow-sm">
                <div className="relative flex-1 min-h-0 flex items-end justify-center px-4 pt-6 bg-[radial-gradient(#E2E0D8_1px,transparent_1px)] [background-size:18px_18px] bg-[#FAF9F5] overflow-hidden">
                  <ResilientImage
                    src={PROFILE.portraitImage}
                    alt={PROFILE.portraitAlt}
                    title={PROFILE.name}
                    className="relative z-10 w-full h-full max-h-[370px] object-contain object-bottom"
                  />
                </div>
                <div className="px-5 py-3.5 border-t border-[#E6E4DD] bg-white flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#15191D]">
                    {PROFILE.name} · {PROFILE.shortRole}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="font-mono text-[#2E63D6] hover:underline underline-offset-4 cursor-pointer py-1"
                  >
                    Full background →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Interactive Hiring Manager Snapshot Strip */}
          <div className="mt-12 pt-8 border-t border-[#DFDDD6] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HIRING_SNAPSHOT.map((item) => {
              const target = SNAPSHOT_ROUTES[item.index] || '/about';
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => onNavigate(target)}
                  className="group text-left p-4 -m-2 rounded-xl hover:bg-white hover:shadow-xs transition-all duration-150 space-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E63D6]"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#6E7378]">
                    <span>
                      {item.index}. {item.label}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#2E63D6] transition-opacity"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-display text-lg font-bold text-[#15191D] group-hover:text-[#2E63D6] transition-colors">
                    {item.value}
                  </div>
                  <div className="text-xs text-[#5A6067] leading-relaxed">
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
        className="border-y border-[#DFDDD6] bg-white py-3 overflow-hidden select-none"
      >
        <div className="flex whitespace-nowrap w-max animate-marquee text-xs font-mono text-[#6E7378]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              {MARQUEE_PHRASES.map((phrase) => (
                <span
                  key={`${dup}-${phrase}`}
                  className="inline-flex items-center gap-8"
                >
                  <span>{phrase}</span>
                  <span className="text-[#C8C6BE]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 01. Product in Motion — Analytico Teaser */}
      <section className="py-16 sm:py-20 bg-[#15191D] text-slate-100 border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-mono text-sky-400">
              01. Product in Motion · Independent Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight heading-gradient-dark [text-wrap:balance]">
              See the thinking move.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed max-w-lg">
              Analytico starts with a sample CSV. Follow the input, the visible
              rule, and the result—then try the working browser-local demo
              yourself with zero uploads or hidden AI endpoints.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/lab/analytico')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-[#15191D] bg-white hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <span>Launch Analytico Lab</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/engineering')}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
              >
                <span>Inspect Web Worker boundary</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-800 bg-[#1C2128] p-6 space-y-5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>ANALYTICO / SAMPLE RUN</span>
                <span className="text-sky-400">LOCAL · NO AI API</span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 rounded-lg bg-[#15191D] border border-slate-800">
                  <div className="text-slate-500">01. INPUT</div>
                  <div className="text-white font-semibold mt-1">12 Rows</div>
                </div>
                <div className="p-3 rounded-lg bg-[#15191D] border border-slate-800">
                  <div className="text-slate-500">02. RULE</div>
                  <div className="text-amber-300 font-semibold mt-1">
                    Trend + ±2σ
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#15191D] border border-slate-800">
                  <div className="text-slate-500">03. RESULT</div>
                  <div className="text-sky-400 font-semibold mt-1 tabular-nums">
                    $41,200
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                A plain CSV with twelve monthly revenue and order records. No
                account or connection to set up—upload your own CSV up to 5 MB /
                20,000 rows.
              </p>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="font-mono text-slate-400 tabular-nums">
                  SAMPLE DATA · MONTH 12 · 3 COLUMNS
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/lab/analytico')}
                  className="font-semibold text-sky-400 hover:underline underline-offset-4 cursor-pointer py-1"
                >
                  Use the real demo →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Selected Work · Start Here */}
      <section className="py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono text-[#2E63D6]">
                02. Selected Work · Start Here
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight heading-gradient [text-wrap:balance]">
                The work, with the evidence.
              </h2>
              <p className="text-[15px] text-[#5A6067] leading-relaxed">
                Try the data demo, visit a live client website, and inspect an
                independent product. Each case study states the contribution and
                what is publicly verifiable.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#15191D] bg-white border border-[#DFDDD6] hover:border-[#15191D] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
            >
              <span>Full project index ({PROJECTS.length})</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredThree.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onNavigate(`/work/${project.slug}`)}
                className="group text-left bg-white border border-[#DFDDD6] hover:border-[#15191D] rounded-2xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E63D6]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F0EFEA] border-b border-[#DFDDD6]">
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
                    <div className="flex items-center gap-2 text-xs font-mono text-[#6E7378] tabular-nums">
                      <span>{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.domain}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#15191D] font-medium">
                        {project.stage}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#15191D] group-hover:text-[#2E63D6] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-serif italic text-[#5A6067]">
                      {project.tagline}
                    </p>
                    <p className="text-sm text-[#5A6067] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F0EFEA] flex items-center justify-between text-xs font-semibold text-[#2E63D6]">
                    <span>View case study</span>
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

      {/* 03. Capabilities & Real 14-Icon Toolkit */}
      <section className="py-20 sm:py-24 bg-white border-y border-[#DFDDD6]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-mono text-[#2E63D6]">
                  03. Capabilities · Built Across the Whole Product
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight heading-gradient [text-wrap:balance]">
                  Strategy, interaction and implementation belong in the same
                  conversation.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/capabilities')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E63D6] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 py-1"
              >
                <span>Explore full capabilities</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-[#DFDDD6] rounded-2xl divide-y md:divide-y-0 md:divide-x divide-[#DFDDD6] bg-[#FAF9F6]">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.index}
                  className="p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <div className="text-xs font-mono text-[#6E7378]">
                      {cap.index} {cap.kicker}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#15191D]">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#5A6067] leading-relaxed">
                      {cap.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(cap.ctaRoute)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E63D6] hover:underline underline-offset-4 cursor-pointer w-fit py-1"
                  >
                    <span>{cap.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Toolkit with real SVG icons */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-bold text-[#15191D]">
                  A stack for the whole job.
                </h3>
                <p className="text-sm text-[#5A6067]">
                  Technology is a set of decisions, not a badge collection.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/engineering')}
                className="text-xs font-semibold text-[#2E63D6] hover:underline underline-offset-4 cursor-pointer py-1"
              >
                Inspect the engineering →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TOOLKIT.map((group) => (
                <div
                  key={group.index}
                  className="p-6 rounded-2xl border border-[#DFDDD6] bg-[#FAF9F6] space-y-5"
                >
                  <div className="space-y-1">
                    <h4 className="font-display text-base font-bold text-[#15191D]">
                      {group.index} {group.title}
                    </h4>
                    <p className="text-xs text-[#5A6067] leading-relaxed">
                      {group.principle}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E6E4DD]">
                    {group.tools.map((tool) => (
                      <div
                        key={tool.name}
                        className="flex items-center gap-2.5 text-xs font-medium text-[#15191D]"
                      >
                        <img
                          src={tool.icon}
                          alt=""
                          width={20}
                          height={20}
                          className="w-5 h-5 object-contain shrink-0"
                        />
                        <span className="truncate">{tool.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04. Journey & Field Notes Preview */}
      <section className="py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-mono text-[#2E63D6]">
                04. The Journey · 2020 → Now
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight heading-gradient [text-wrap:balance]">
                A path built in parallel.
              </h2>
              <p className="text-sm text-[#5A6067] leading-relaxed">
                Computer Science at NUST gave me the fundamentals. Independent
                client and product work under Webspect AI &amp; Dev taught me to
                ship. Leading engineering at Sichel Technologies taught me how
                to make systems dependable with a team.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#15191D] bg-white border border-[#DFDDD6] hover:border-[#15191D] rounded-lg transition-colors cursor-pointer min-h-[42px]"
              >
                <span>Read full background &amp; 4 roles</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {journeyPreview.map((role) => (
                <div
                  key={role.organization}
                  className="p-6 rounded-2xl bg-white border border-[#DFDDD6] space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6E7378] tabular-nums">
                    <span className="text-[#2E63D6] font-semibold">
                      {role.stage}
                    </span>
                    <span>{role.period}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#15191D]">
                    {role.role} · {role.organization}
                  </h3>
                  <p className="text-sm text-[#5A6067] leading-relaxed">
                    {role.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Field Notes Teaser */}
          <div className="pt-12 border-t border-[#DFDDD6] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#6E7378]">
                  05. Field Notes
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold heading-gradient">
                  Thinking in public.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/notes')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E63D6] hover:underline underline-offset-4 cursor-pointer py-1"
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
                  className="group text-left p-6 rounded-2xl bg-white border border-[#DFDDD6] hover:border-[#15191D] flex flex-col justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-mono text-[#6E7378]">
                      {note.index} · {note.category}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#15191D] group-hover:text-[#2E63D6] transition-colors">
                      {note.title}
                    </h3>
                    <p className="text-xs text-[#5A6067] leading-relaxed">
                      {note.summary}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#2E63D6]">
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
