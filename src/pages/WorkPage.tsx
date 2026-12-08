import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectStage } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import { TypewriterText } from '../components/TypewriterText';

interface WorkPageProps {
  onNavigate: (to: string) => void;
}

const STAGES: ProjectStage[] = [
  'All',
  'Live',
  'Complete',
  'In progress',
  'Preview',
];

const WORK_TYPING_PHRASES = [
  'Shown with proof.',
  'Scoped with honesty.',
  'Built to be inspected.',
];

export function WorkPage({ onNavigate }: WorkPageProps) {
  const [selectedStage, setSelectedStage] = useState<ProjectStage>('All');

  const counts = useMemo(() => {
    const map: Record<ProjectStage, number> = {
      All: PROJECTS.length,
      Live: 0,
      Complete: 0,
      'In progress': 0,
      Preview: 0,
    };
    for (const p of PROJECTS) {
      map[p.stage]++;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (selectedStage === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.stage === selectedStage);
  }, [selectedStage]);

  return (
    <div>
      {/* Dark Obsidian Page Header + Featured Analytico Callout */}
      <section className="py-14 sm:py-16 bg-[#090C11] text-slate-100 obsidian-grid border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <header className="space-y-4 max-w-2xl">
            <p className="text-xs font-mono text-[#38BDF8]">
              Selected Work · The Public Record
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
              <span className="heading-gradient-dark block">Built for use.</span>
              <span className="font-serif italic font-normal block min-h-[1.18em]">
                <TypewriterText
                  phrases={WORK_TYPING_PHRASES}
                  className="heading-gradient-accent"
                />
              </span>
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Independent products, a live client website, and work in progress.
              Each entry is explicit about what you can inspect today.
            </p>
          </header>

          {/* Featured Analytico Banner */}
          <div className="rounded-2xl bg-[#0D1117] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-mono text-[#38BDF8]">
                FEATURED · ANALYTICO · 01—08 · LOCAL DATA DEMO
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold heading-gradient-dark">
                From CSV to a question.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                12 sample rows ready immediately, or load your own CSV privately
                in your browser inside the Product Lab.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/lab/analytico')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                <span>Try Analytico now</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/work/analytico-ai')}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-slate-200 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                <span>Read case study</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Crisp Slate-White Project Index */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] text-[#090C11]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold heading-gradient">
                01. Project Index — What is public
              </h2>
              <p className="text-sm text-slate-600">
                Open the three documented cases; remaining projects stay clearly
                marked until public walkthroughs are ready.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by stage"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-lg w-fit"
            >
              {STAGES.map((stage) => {
                const active = selectedStage === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedStage(stage)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#090C11] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#090C11]'
                    }`}
                  >
                    {stage} ({counts[stage]})
                  </button>
                );
              })}
            </div>
          </div>

          {/* All 8 Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onNavigate(`/work/${project.slug}`)}
                className="group text-left bg-white border border-slate-200 hover:border-[#2563EB] rounded-2xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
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
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                      <span>{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.domain}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#090C11] font-semibold">
                        {project.stage}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#090C11] group-hover:text-[#2563EB] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.tagline}
                    </p>
                    <p className="text-xs text-slate-500">
                      {project.caseStudy.publicEvidenceLabel}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#2563EB]">
                    <span>
                      {project.caseStudy.documented
                        ? 'Open case study'
                        : 'View scope & status'}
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

          {/* NDA & Scope Note */}
          <p className="text-xs text-slate-500 border-t border-slate-200 pt-6">
            Projects without a verified public walkthrough are listed for full
            context. Internal Sichel Technologies work, NDA material, and private
            client details are excluded.
          </p>
        </div>
      </section>
    </div>
  );
}
