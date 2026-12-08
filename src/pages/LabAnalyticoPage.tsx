import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnalyticoLab } from '../components/AnalyticoLab';
import { TypewriterText } from '../components/TypewriterText';

interface LabAnalyticoPageProps {
  onNavigate: (to: string) => void;
}

const LAB_TYPING_PHRASES = [
  'make sense.',
  'stay private.',
  'show the rule.',
];

export function LabAnalyticoPage({ onNavigate }: LabAnalyticoPageProps) {
  return (
    <div>
      {/* Lab Header */}
      <section className="py-12 sm:py-14 border-b border-[#DFDDD6] bg-[#F6F5F1]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/work/analytico-ai')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#5A6067] hover:text-[#15191D] cursor-pointer py-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Analytico case study</span>
            </button>

            <span className="text-xs font-mono text-[#6E7378]">
              LOCAL PROCESSING · NO UPLOAD · NO AI API
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-mono text-[#2E63D6]">
                PRODUCT LAB / ANALYTICO
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
                <span className="heading-gradient">Make the data </span>
                <span className="font-serif italic font-normal">
                  <TypewriterText
                    phrases={LAB_TYPING_PHRASES}
                    className="heading-gradient-accent"
                  />
                </span>
              </h1>
              <p className="text-base text-[#5A6067] leading-relaxed max-w-2xl">
                Load a sample or bring your own CSV. Choose a metric, inspect
                the chart and rows, and see the exact deterministic rule behind
                every finding.
              </p>
            </div>

            <div className="lg:col-span-4 p-4 rounded-xl bg-white border border-[#DFDDD6] space-y-1 text-xs font-mono text-[#5A6067]">
              <div className="text-[#15191D] font-semibold">
                01. CSV Input → 02. Worker + Rules → 03. Visible Result
              </div>
              <div>
                Files are parsed on this device (5 MB and 20,000-row cap).
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Working Workbench */}
      <AnalyticoLab />

      {/* Bottom Link */}
      <section className="py-12 bg-[#F6F5F1]">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#5A6067]">
            Interested in the architecture, Web Worker boundaries, and sampling
            limits behind Analytico?
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/work/analytico-ai')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#15191D] bg-white border border-[#DFDDD6] hover:border-[#15191D] rounded-lg transition-colors min-h-[42px] cursor-pointer"
            >
              <span>Read case study</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/engineering')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors min-h-[42px] cursor-pointer"
            >
              <span>Inspect engineering boundary</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
