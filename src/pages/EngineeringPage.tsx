import { ArrowRight } from 'lucide-react';
import { ENGINEERING_DATA_PATH, PROFILE } from '../data/portfolio';

interface EngineeringPageProps {
  onNavigate: (to: string) => void;
}

export function EngineeringPage({ onNavigate }: EngineeringPageProps) {
  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-6 space-y-16">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-mono text-[#2E63D6]">
              ENGINEERING / PUBLIC IMPLEMENTATION
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
              <span className="heading-gradient">Show the </span>
              <span className="font-serif italic font-normal heading-gradient-accent">
                working parts.
              </span>
            </h1>
            <p className="text-base text-[#5A6067] leading-relaxed">
              Analytico is a bounded public demonstration: data enters, a
              dedicated Web Worker calculates, and the interface returns a
              result with the evidence directly beside it.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/lab/analytico')}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
          >
            <span>Open the working demo</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </header>

        {/* Boundary Map Banner */}
        <div className="rounded-2xl bg-[#15191D] text-slate-100 p-6 sm:p-8 space-y-6 border border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="space-y-1">
              <div className="text-xs font-mono text-sky-400">
                ANALYTICO / BOUNDARY MAP · LOCAL MODE
              </div>
              <div className="text-sm text-slate-300">
                File stays on your device · No upload endpoint · No model call
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 tabular-nums">
              <span>5 MB FILE CAP</span>
              <span aria-hidden="true">·</span>
              <span>20,000 ROW CAP</span>
              <span aria-hidden="true">·</span>
              <span>200-PT CHART SAMPLING</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {ENGINEERING_DATA_PATH.map((step) => (
              <div
                key={step.index}
                className="p-4 rounded-xl bg-[#1C2128] border border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-sky-400 font-semibold">
                    {step.index}. {step.tier}
                  </span>
                  <span className="text-slate-400">{step.rule}</span>
                </div>
                <div className="text-sm font-bold text-white">
                  {step.component}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 02 - 05 Technical Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="p-7 rounded-2xl bg-white border border-[#DFDDD6] space-y-3">
            <div className="text-xs font-mono text-[#2E63D6]">
              02. TRUST BOUNDARY
            </div>
            <h2 className="font-display text-xl font-bold text-[#15191D]">
              Your file stays in this browser.
            </h2>
            <p className="text-sm text-[#5A6067] leading-relaxed">
              The public demo has no upload endpoint or model call. It rejects
              files over 5 MB and limits accepted data to 20,000 rows. Bad input
              returns an explicit error; the interface never quietly switches to
              sample results.
            </p>
          </article>

          <article className="p-7 rounded-2xl bg-white border border-[#DFDDD6] space-y-3">
            <div className="text-xs font-mono text-[#2E63D6]">03. METHOD</div>
            <h2 className="font-display text-xl font-bold text-[#15191D]">
              The insight has an explicit rule.
            </h2>
            <p className="text-sm text-[#5A6067] leading-relaxed">
              Trend compares the first and last numeric values in file order. An
              outlier is flagged beyond two standard deviations (2σ) from the
              mean. Those simple rules are exposed directly beside the raw
              table—without claiming causation or making forecasts.
            </p>
          </article>

          <article className="p-7 rounded-2xl bg-white border border-[#DFDDD6] space-y-3">
            <div className="text-xs font-mono text-[#2E63D6]">
              04. PERFORMANCE CHOICE
            </div>
            <h2 className="font-display text-xl font-bold text-[#15191D]">
              Bound the rendering work.
            </h2>
            <p className="text-sm text-[#5A6067] leading-relaxed">
              Analysis runs on the selected numeric column; the SVG chart
              samples display points above 200 so it never tries to draw
              thousands of marks. CSV parsing runs inside a dedicated Web Worker
              to keep the main thread responsive.
            </p>
          </article>

          <article className="p-7 rounded-2xl bg-white border border-[#DFDDD6] space-y-3">
            <div className="text-xs font-mono text-[#2E63D6]">
              05. WHAT I WOULD TEST NEXT
            </div>
            <h2 className="font-display text-xl font-bold text-[#15191D]">
              Measure before claiming speed.
            </h2>
            <p className="text-sm text-[#5A6067] leading-relaxed">
              Public field telemetry is not published yet. The next verification
              pass records repeatable benchmarks across device classes and
              network conditions alongside accessibility audits and malformed-CSV
              fuzz tests.
            </p>
          </article>
        </div>

        {/* Applied ML Research (NUST Dissertation) */}
        <section className="p-7 sm:p-8 rounded-2xl bg-[#FAF9F6] border border-[#DFDDD6] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <div className="text-xs font-mono text-[#6E7378]">
              ACADEMIC FOUNDATION · {PROFILE.education.institution} (
              {PROFILE.education.period})
            </div>
            <h2 className="font-display text-2xl font-bold text-[#15191D]">
              {PROFILE.education.dissertationTitle}
            </h2>
            <p className="text-sm text-[#5A6067] leading-relaxed">
              {PROFILE.education.dissertationDetail} Built to study model
              evaluation boundaries and expose predictions through a simple web
              interface for human review.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('/lab/analytico')}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
            >
              <span>Inspect Analytico Lab</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
