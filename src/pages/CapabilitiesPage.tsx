import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  CAPABILITIES,
  FULL_SKILLS_MATRIX,
  TOOLKIT,
} from '../data/portfolio';
import { TypewriterText } from '../components/TypewriterText';

interface CapabilitiesPageProps {
  onNavigate: (to: string) => void;
}

const CAPABILITIES_TYPING = ['same job.', 'same system.', 'same standard.'];

const HIRING_EVALUATION = [
  {
    index: '01',
    title: 'End-to-End Ownership',
    detail:
      'Leads requirements, architecture, frontend, backend, database design, and release review at Sichel Technologies.',
  },
  {
    index: '02',
    title: 'Team Mentorship & Quality',
    detail:
      'Mentors two junior engineers, conducts code reviews, and strengthens automated testing and CI/CD consistency.',
  },
  {
    index: '03',
    title: 'Pragmatic Stack Range',
    detail:
      'Ships production features across TypeScript, React, Next.js, PHP/Laravel, Python, MySQL, PostgreSQL, and Redis.',
  },
  {
    index: '04',
    title: 'Bounded Applied AI',
    detail:
      'Integrates OpenAI, Gemini, n8n, and TensorFlow workflows with deterministic rules and human review checkpoints.',
  },
];

export function CapabilitiesPage({ onNavigate }: CapabilitiesPageProps) {
  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-6 space-y-16">
        {/* Header */}
        <header className="space-y-4 max-w-2xl">
          <p className="text-xs font-mono text-[#2E63D6]">
            CAPABILITIES / BRIGHT CHETENI · PRODUCT ENGINEERING
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
            <span className="heading-gradient">Three parts of the </span>
            <span className="font-serif italic font-normal">
              <TypewriterText
                phrases={CAPABILITIES_TYPING}
                className="heading-gradient-accent"
              />
            </span>
          </h1>
          <p className="text-base text-[#5A6067] leading-relaxed">
            Strategy, interface design, and full-stack implementation belong in
            the same conversation—whether leading a team at Sichel Technologies
            or shipping client products independently.
          </p>
        </header>

        {/* Hiring Manager Evaluation Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DFDDD6] rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-[#DFDDD6] bg-white">
          {HIRING_EVALUATION.map((item) => (
            <div key={item.index} className="p-5 space-y-1.5">
              <div className="text-xs font-mono text-[#2E63D6] font-semibold">
                {item.index}. TEAM FIT
              </div>
              <h2 className="font-display text-base font-bold text-[#15191D]">
                {item.title}
              </h2>
              <p className="text-xs text-[#5A6067] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </section>

        {/* 3 Core Capability Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.index}
              className="p-7 rounded-2xl bg-white border border-[#DFDDD6] flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="text-xs font-mono text-[#2E63D6]">
                  {cap.index} CAPABILITY · {cap.kicker}
                </div>
                <h2 className="font-display text-2xl font-bold text-[#15191D]">
                  {cap.title}
                </h2>
                <p className="text-sm text-[#5A6067] leading-relaxed">
                  {cap.summary}
                </p>
                <ul className="space-y-2.5 pt-2 border-t border-[#F0EFEA]">
                  {cap.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs text-[#373B40] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#2E63D6] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(cap.ctaRoute)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E63D6] hover:underline underline-offset-4 cursor-pointer w-fit py-1"
              >
                <span>{cap.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* Full Stack & 14-Icon Toolkit */}
        <section id="stack" className="space-y-8 pt-6 border-t border-[#DFDDD6]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-mono text-[#6E7378]">
                THE TOOLKIT &amp; TECHNICAL SKILLS
              </p>
              <h2 className="font-display text-3xl font-bold heading-gradient">
                A stack for the whole job.
              </h2>
              <p className="text-sm text-[#5A6067]">
                Technology is a set of decisions, not a badge collection. Tools
                change; the standard for useful, maintainable work does not.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOOLKIT.map((group) => (
              <div
                key={group.index}
                className="p-6 rounded-2xl border border-[#DFDDD6] bg-white space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-[#15191D]">
                    {group.index} {group.title}
                  </h3>
                  <p className="text-xs text-[#5A6067] leading-relaxed">
                    {group.principle}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#F0EFEA]">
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
                      <span>{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Complete CV Skills Matrix */}
          <div className="rounded-2xl border border-[#DFDDD6] bg-[#FAF9F6] divide-y divide-[#E6E4DD]">
            {FULL_SKILLS_MATRIX.map((row) => (
              <div
                key={row.category}
                className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 items-center"
              >
                <div className="md:col-span-3 text-xs font-mono font-semibold text-[#15191D]">
                  {row.category}
                </div>
                <div className="md:col-span-9 text-sm text-[#5A6067]">
                  {row.items}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Working Together CTA */}
        <section className="rounded-2xl bg-[#15191D] text-white p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-mono text-sky-400">
              WORKING TOGETHER
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold heading-gradient-dark">
              Start with the decision that matters.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              For a role, share the team’s ownership area and engineering
              challenges. For a product, share the user, workflow, and current
              stage. We can define a sensible first slice from there.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-[#15191D] bg-white hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
          >
            <span>Discuss the work</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </section>
      </div>
    </div>
  );
}
