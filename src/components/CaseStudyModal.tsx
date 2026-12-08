import { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectDiagram } from './ProjectDiagram';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
            <span>{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Media Frame */}
        <div className="aspect-[16/9] w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
          {project.image ? (
            <ResilientImage
              src={project.image}
              alt={project.imageAlt || project.title}
              title={project.title}
              className="w-full h-full object-cover"
            />
          ) : project.diagramType ? (
            <ProjectDiagram type={project.diagramType} />
          ) : null}
        </div>

        {/* Case Study Body */}
        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-3">
            <h2
              id="case-study-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]"
            >
              {project.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
              {project.summary}
            </p>
            <p className="text-sm font-medium text-[#2563EB] pt-1">
              Measured Outcome: {project.outcome}
            </p>
          </div>

          {/* Challenge vs Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Engineering Challenge
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Architectural Solution
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Benchmarks Table */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900">
              Production Benchmarks
            </h3>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500 font-medium">
                  <tr>
                    <th className="py-3 px-4">Metric</th>
                    <th className="py-3 px-4 text-right">Baseline</th>
                    <th className="py-3 px-4 text-right">Post-Release</th>
                    <th className="py-3 px-4 text-right">Delta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {project.benchmarks.map((row) => (
                    <tr key={row.metric} className="bg-white">
                      <td className="py-3 px-4 font-medium text-slate-900">
                        {row.metric}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-slate-500 tabular-nums">
                        {row.before}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs font-medium text-slate-900 tabular-nums">
                        {row.after}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                        {row.delta}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Stack & External Links */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-200">
            <div className="text-xs font-mono text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-slate-900">Stack:</span>
              {project.stack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2">
                  <span>{tech}</span>
                  {idx < project.stack.length - 1 && (
                    <span className="text-slate-300" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Architecture Notes</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
