import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS, ProjectEntry } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectCardVisual } from '../components/ProjectCardVisual';

interface CaseStudyPageProps {
  slug: string;
  onNavigate: (to: string) => void;
}

export function CaseStudyPage({ slug, onNavigate }: CaseStudyPageProps) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project: ProjectEntry = index >= 0 ? PROJECTS[index] : PROJECTS[0];
  const nextProject = PROJECTS[(index >= 0 ? index + 1 : 1) % PROJECTS.length];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-6 space-y-12">
        {/* Back Breadcrumb */}
        <div>
          <button
            type="button"
            onClick={() => onNavigate('/work')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5A6067] hover:text-[#15191D] transition-colors cursor-pointer py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All work</span>
          </button>
        </div>

        {/* Title & Short Version Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#6E7378] tabular-nums">
              <span className="text-[#2E63D6] font-semibold">
                {project.domain}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.stage}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight heading-gradient [text-wrap:balance]">
              {project.title}
              <span className="text-[#2E63D6]">.</span>
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-[#373B40]">
              {project.tagline}
            </p>

            <p className="text-base text-[#5A6067] leading-relaxed max-w-2xl">
              {project.summary}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              {project.caseStudy.demoRoute && (
                <button
                  type="button"
                  onClick={() => onNavigate(project.caseStudy.demoRoute!)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors min-h-[42px] cursor-pointer"
                >
                  <span>Try the live local demo</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}

              {project.caseStudy.liveUrl && (
                <a
                  href={project.caseStudy.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors min-h-[42px]"
                >
                  <span>Visit live website (mist.co.zw)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* The Short Version Sidebar */}
          <aside className="lg:col-span-5 bg-white border border-[#DFDDD6] rounded-2xl p-6 space-y-5">
            <div className="text-xs font-mono text-[#6E7378]">
              THE SHORT VERSION
            </div>

            <dl className="space-y-4 text-sm">
              <div className="pb-3 border-b border-[#F0EFEA]">
                <dt className="text-xs font-mono text-[#6E7378]">
                  PUBLIC EVIDENCE
                </dt>
                <dd className="font-semibold text-[#15191D] mt-0.5">
                  {project.caseStudy.publicEvidenceLabel}
                </dd>
              </div>
              <div className="pb-3 border-b border-[#F0EFEA]">
                <dt className="text-xs font-mono text-[#6E7378]">STATUS</dt>
                <dd className="font-semibold text-[#15191D] mt-0.5">
                  {project.stage} · {project.caseStudy.statusNote}
                </dd>
              </div>
              <div className="pb-3 border-b border-[#F0EFEA]">
                <dt className="text-xs font-mono text-[#6E7378]">ROLE</dt>
                <dd className="text-[#373B40] mt-0.5">
                  {project.caseStudy.roleSummary}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#6E7378]">TOOLKIT</dt>
                <dd className="font-mono text-xs text-[#15191D] mt-1">
                  {project.caseStudy.stack.join(' · ')}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        {/* Visual Showcase */}
        <div className="aspect-[16/9] max-h-[480px] w-full rounded-2xl overflow-hidden border border-[#DFDDD6] bg-[#F0EFEA]">
          {project.image ? (
            <ResilientImage
              src={project.image}
              alt={project.imageAlt || project.title}
              title={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <ProjectCardVisual project={project} />
          )}
        </div>

        {/* Numbered 01-06 Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#DFDDD6] space-y-2.5">
            <div className="text-xs font-mono text-[#2E63D6]">
              01. THE PROBLEM
            </div>
            <p className="text-[15px] text-[#373B40] leading-relaxed">
              {project.caseStudy.problem}
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#DFDDD6] space-y-2.5">
            <div className="text-xs font-mono text-[#2E63D6]">
              02. MY CONTRIBUTION
            </div>
            <p className="text-[15px] text-[#373B40] leading-relaxed">
              {project.caseStudy.contribution}
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#DFDDD6] space-y-4">
            <div className="text-xs font-mono text-[#2E63D6]">
              03. PRODUCT DECISIONS
            </div>
            <ul className="space-y-2.5">
              {project.caseStudy.decisions.map((d, i) => (
                <li
                  key={d}
                  className="flex items-start gap-3 text-sm text-[#373B40]"
                >
                  <span className="font-mono text-xs text-[#2E63D6] font-semibold tabular-nums mt-0.5">
                    0{i + 1}
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#DFDDD6] space-y-4">
            <div className="text-xs font-mono text-[#2E63D6]">
              04. THE SYSTEM
            </div>
            <p className="text-sm text-[#5A6067] leading-relaxed">
              {project.caseStudy.systemSummary}
            </p>
            <ul className="space-y-2">
              {project.caseStudy.systemPoints.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2 text-sm text-[#15191D]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#2E63D6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-[#FAF9F6] border border-[#DFDDD6] space-y-2.5">
            <div className="text-xs font-mono text-[#6E7378]">
              05. WHAT IS TRUE TODAY (RESULT &amp; BOUNDARIES)
            </div>
            <p className="text-sm text-[#373B40] leading-relaxed">
              {project.caseStudy.truthAndBoundaries}
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-[#FAF9F6] border border-[#DFDDD6] space-y-2.5">
            <div className="text-xs font-mono text-[#6E7378]">
              06. NEXT ITERATION
            </div>
            <p className="text-sm text-[#373B40] leading-relaxed">
              {project.caseStudy.nextIteration}
            </p>
          </div>
        </div>

        {/* Continue Exploring */}
        <div className="pt-8 border-t border-[#DFDDD6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/work')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A6067] hover:text-[#15191D] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to project index</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(`/work/${nextProject.slug}`)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E63D6] hover:underline underline-offset-4 cursor-pointer"
          >
            <span>
              Next case study: {nextProject.index}. {nextProject.title}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
