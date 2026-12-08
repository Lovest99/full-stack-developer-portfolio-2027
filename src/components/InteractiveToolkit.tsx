import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TECH_PROOF_MAP, TOOLKIT } from '../data/portfolio';

interface InteractiveToolkitProps {
  onNavigate: (to: string) => void;
}

export function InteractiveToolkit({ onNavigate }: InteractiveToolkitProps) {
  const [selectedTool, setSelectedTool] = useState<string>('TypeScript');
  const activeProof = TECH_PROOF_MAP[selectedTool] || TECH_PROOF_MAP.TypeScript;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TOOLKIT.map((group) => (
          <div
            key={group.index}
            className="p-6 rounded-2xl border border-slate-200 bg-white space-y-5"
          >
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold text-[#090C11]">
                {group.index} {group.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {group.principle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
              {group.tools.map((tool) => {
                const isSelected = selectedTool === tool.name;
                return (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={() => setSelectedTool(tool.name)}
                    aria-pressed={isSelected}
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer text-left min-h-[38px] ${
                      isSelected
                        ? 'bg-[#090C11] text-white shadow-xs'
                        : 'bg-slate-50 text-slate-800 hover:bg-slate-100 border border-slate-200/70'
                    }`}
                  >
                    <span className="w-6 h-6 rounded bg-white flex items-center justify-center shrink-0 p-0.5">
                      <img
                        src={tool.icon}
                        alt=""
                        width={18}
                        height={18}
                        className="w-4 h-4 object-contain"
                      />
                    </span>
                    <span className="truncate">{tool.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Live Proof Inspection Bar */}
      <div className="rounded-2xl bg-[#090C11] text-slate-100 border border-slate-800 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-[#38BDF8] font-semibold">
              SELECTED STACK PROOF · {activeProof.name}
            </span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-400">{activeProof.group}</span>
          </div>
          <p className="text-sm text-slate-200 leading-relaxed">
            {activeProof.experience}
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-400 pt-1">
            <span className="text-slate-300 font-semibold">Applied in:</span>
            {activeProof.usedIn.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span>{item}</span>
                {idx < activeProof.usedIn.length - 1 && (
                  <span className="text-slate-700" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="shrink-0">
          {activeProof.projectSlug ? (
            <button
              type="button"
              onClick={() => onNavigate(`/work/${activeProof.projectSlug}`)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
            >
              <span>Inspect related case study</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-900 bg-white hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
            >
              <span>View production experience</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
