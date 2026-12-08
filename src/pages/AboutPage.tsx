import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { EXPERIENCE_ROLES, PROFILE } from '../data/portfolio';
import { ResilientImage } from '../components/ResilientImage';
import { TypewriterText } from '../components/TypewriterText';

interface AboutPageProps {
  onNavigate: (to: string) => void;
  onOpenCV: () => void;
}

const ABOUT_TYPING = ['instinct.', 'discipline.', 'ownership.'];

export function AboutPage({ onNavigate, onOpenCV }: AboutPageProps) {
  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-6 space-y-16">
        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-mono text-[#2E63D6]">
                ABOUT / BRIGHT CHETENI · {PROFILE.location}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
                <span className="heading-gradient">Builder by </span>
                <span className="font-serif italic font-normal">
                  <TypewriterText
                    phrases={ABOUT_TYPING}
                    className="heading-gradient-accent"
                  />
                </span>
              </h1>
              <p className="text-lg text-[#373B40] leading-relaxed">
                I like the difficult middle between a promising idea and a
                product someone can depend on.
              </p>
              <p className="text-[15px] text-[#5A6067] leading-relaxed">
                I’m a software engineer and product builder based in Bulawayo,
                Zimbabwe. My work connects product direction, interface design,
                full-stack delivery, and practical AI systems. I serve as Lead
                Software Engineer at Sichel Technologies (internal work kept
                private) and build public client work and independent products
                through Webspect AI &amp; Dev.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PROFILE.cvPdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Public CV (PDF)</span>
              </a>

              <button
                type="button"
                onClick={onOpenCV}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#15191D] bg-white border border-[#DFDDD6] hover:border-[#15191D] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                <span>Read CV in browser</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-1.5 px-3 py-3 text-xs font-semibold text-[#2E63D6] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>Work with Bright</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-80 sm:h-96 lg:h-full rounded-2xl overflow-hidden border border-[#DFDDD6] bg-[radial-gradient(#E2E0D8_1px,transparent_1px)] [background-size:18px_18px] bg-[#FAF9F5] flex items-end justify-center px-4 pt-6">
              <ResilientImage
                src={PROFILE.portraitImage}
                alt={PROFILE.portraitAlt}
                title={PROFILE.name}
                className="w-full h-full max-h-[380px] object-contain object-bottom"
              />
            </div>
          </div>
        </section>

        {/* 3 Working Principles */}
        <section className="grid grid-cols-1 md:grid-cols-3 border border-[#DFDDD6] rounded-2xl divide-y md:divide-y-0 md:divide-x divide-[#DFDDD6] bg-white">
          <div className="p-6 space-y-1.5">
            <div className="text-xs font-mono text-[#2E63D6]">
              01. PRODUCT DIRECTION
            </div>
            <div className="font-display text-lg font-bold text-[#15191D]">
              Find the useful first version.
            </div>
          </div>
          <div className="p-6 space-y-1.5">
            <div className="text-xs font-mono text-[#2E63D6]">
              02. ENGINEERING
            </div>
            <div className="font-display text-lg font-bold text-[#15191D]">
              Build the path from interface to system.
            </div>
          </div>
          <div className="p-6 space-y-1.5">
            <div className="text-xs font-mono text-[#2E63D6]">
              03. AI WITH BOUNDARIES
            </div>
            <div className="font-display text-lg font-bold text-[#15191D]">
              Give models a specific, testable role.
            </div>
          </div>
        </section>

        {/* Complete 4-Role Career Record */}
        <section className="space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-[#6E7378]">
              CAREER TIMELINE · 2022 → PRESENT
            </p>
            <h2 className="font-display text-3xl font-bold heading-gradient">
              Experience across leadership, client delivery, and product builds.
            </h2>
          </div>

          <div className="divide-y divide-[#DFDDD6] border-y border-[#DFDDD6]">
            {EXPERIENCE_ROLES.map((item) => (
              <article
                key={item.organization}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-4 space-y-1">
                  <div className="font-mono text-xs text-[#2E63D6] font-semibold tabular-nums">
                    {item.period}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#15191D]">
                    {item.role}
                  </h3>
                  <div className="text-sm font-semibold text-[#373B40]">
                    {item.organization}
                  </div>
                  <div className="text-xs text-[#6E7378]">
                    {item.locationOrScope}
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  <p className="text-sm text-[#373B40] leading-relaxed">
                    {item.summary}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#5A6067]">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-[#2E63D6] font-mono">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="p-7 sm:p-8 rounded-2xl bg-white border border-[#DFDDD6] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <div className="text-xs font-mono text-[#2E63D6]">
              FOUNDATION · {PROFILE.education.period}
            </div>
            <h2 className="font-display text-2xl font-bold text-[#15191D]">
              {PROFILE.education.degree} — {PROFILE.education.institution}
            </h2>
            <p className="text-sm text-[#5A6067] leading-relaxed">
              The lasting lesson was thinking in systems: inputs, constraints,
              people, and the decisions software makes possible. Dissertation:{' '}
              <span className="font-medium text-[#15191D]">
                {PROFILE.education.dissertationTitle}
              </span>{' '}
              ({PROFILE.education.dissertationDetail})
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
            >
              <span>Start a conversation</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
