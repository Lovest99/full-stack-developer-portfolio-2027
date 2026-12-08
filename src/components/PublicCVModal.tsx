import { useEffect } from 'react';
import { ArrowUpRight, Printer, X } from 'lucide-react';
import {
  EXPERIENCE_ROLES,
  FULL_SKILLS_MATRIX,
  PROFILE,
  PROJECTS,
} from '../data/portfolio';

interface PublicCVModalProps {
  open: boolean;
  onClose: () => void;
}

export function PublicCVModal({ open, onClose }: PublicCVModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="public-cv-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#DFDDD6] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Actions */}
        <div className="sticky top-0 z-10 no-print flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-[#DFDDD6]">
          <span className="text-xs font-mono text-[#6E7378]">
            Bright Cheteni · Public Curriculum Vitae
          </span>
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.cvPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#15191D] bg-[#F6F5F1] border border-[#DFDDD6] hover:bg-[#ECEAE3] rounded-lg transition-colors min-h-[38px]"
            >
              <span>Download Official PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors min-h-[38px] cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Public CV"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DFDDD6] text-[#5A6067] hover:text-[#15191D] hover:bg-[#F6F5F1] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* CV Sheet */}
        <div className="p-6 sm:p-10 space-y-7 text-[#15191D]">
          <header className="border-b border-[#E6E4DD] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2
                id="public-cv-title"
                className="font-display text-3xl font-bold tracking-tight"
              >
                {PROFILE.name}
              </h2>
              <p className="text-sm font-semibold text-[#2E63D6]">
                {PROFILE.fullTitle}
              </p>
              <p className="text-xs text-[#6E7378]">{PROFILE.location}</p>
            </div>
            <div className="text-xs font-mono text-[#5A6067] space-y-1 sm:text-right">
              <div>{PROFILE.email}</div>
              <div>{PROFILE.whatsappNumber}</div>
              <div>linkedin.com/in/bright-cheteni-6a2597177</div>
            </div>
          </header>

          <section className="space-y-1.5">
            <h3 className="text-xs font-mono text-[#6E7378]">PROFILE</h3>
            <p className="text-sm text-[#373B40] leading-relaxed">
              Lead software engineer and product builder with experience
              translating operational requirements into usable web applications.
              Combines TypeScript and React frontend work with PHP/Laravel,
              relational databases, integrations, and AI-enabled workflows. Leads
              delivery, reviews code, and mentors junior developers.
            </p>
          </section>

          <section className="space-y-2.5">
            <h3 className="text-xs font-mono text-[#6E7378]">TECHNICAL SKILLS</h3>
            <div className="space-y-2">
              {FULL_SKILLS_MATRIX.map((group) => (
                <div key={group.category} className="text-xs leading-relaxed">
                  <span className="font-semibold text-[#15191D]">
                    {group.category}:{' '}
                  </span>
                  <span className="text-[#5A6067]">{group.items}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-xs font-mono text-[#6E7378]">
              PROFESSIONAL EXPERIENCE
            </h3>
            <div className="space-y-4 divide-y divide-[#F0EFEA]">
              {EXPERIENCE_ROLES.map((role) => (
                <div
                  key={role.organization}
                  className="pt-4 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-2"
                >
                  <div className="sm:col-span-3 text-xs font-mono text-[#6E7378] tabular-nums">
                    {role.period}
                  </div>
                  <div className="sm:col-span-9 space-y-1.5">
                    <div className="text-sm font-bold text-[#15191D]">
                      {role.role} · {role.organization}
                    </div>
                    <ul className="space-y-1 text-xs text-[#5A6067] leading-relaxed">
                      {role.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-xs font-mono text-[#6E7378]">
              SELECTED PUBLIC WORK
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[PROJECTS[0], PROJECTS[2], PROJECTS[1], PROJECTS[5]].map((p) => (
                <div
                  key={p.id}
                  className="p-3.5 rounded-xl border border-[#E6E4DD] bg-[#FAF9F6] space-y-1"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#6E7378]">
                    <span>{p.domain}</span>
                    <span>{p.stage}</span>
                  </div>
                  <div className="text-sm font-bold text-[#15191D]">
                    {p.title}
                  </div>
                  <p className="text-xs text-[#5A6067]">{p.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-1.5 pt-2 border-t border-[#E6E4DD]">
            <h3 className="text-xs font-mono text-[#6E7378]">EDUCATION</h3>
            <div className="text-sm font-bold text-[#15191D]">
              {PROFILE.education.degree} · {PROFILE.education.institution} (
              {PROFILE.education.period})
            </div>
            <p className="text-xs text-[#5A6067]">
              Dissertation: {PROFILE.education.dissertationTitle} —{' '}
              {PROFILE.education.dissertationDetail}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
