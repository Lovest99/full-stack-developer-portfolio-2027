import { ArrowRight } from 'lucide-react';
import { FIELD_NOTES } from '../data/portfolio';

interface NotesPageProps {
  onNavigate: (to: string) => void;
}

export function NotesPage({ onNavigate }: NotesPageProps) {
  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-6 space-y-14">
        <header className="space-y-4 max-w-2xl">
          <p className="text-xs font-mono text-[#2E63D6]">
            FIELD NOTES / PUBLIC DECISIONS · {FIELD_NOTES.length} NOTES
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
            <span className="heading-gradient">The decisions behind the </span>
            <span className="font-serif italic font-normal heading-gradient-accent">
              pixels.
            </span>
          </h1>
          <p className="text-base text-[#5A6067] leading-relaxed">
            Short notes from work I can discuss publicly. Specific product and
            architecture choices, visible boundaries, and the live work beside
            each explanation.
          </p>
        </header>

        <div className="space-y-8">
          {FIELD_NOTES.map((note) => (
            <article
              key={note.id}
              id={note.id}
              className="p-7 sm:p-9 rounded-2xl bg-white border border-[#DFDDD6] space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0EFEA] pb-5">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#6E7378]">
                    <span className="text-[#2E63D6] font-semibold">
                      {note.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{note.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{note.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{note.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#15191D]">
                    {note.title}
                  </h2>
                  <p className="text-sm text-[#5A6067] leading-relaxed">
                    {note.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(note.actionRoute)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#15191D] hover:bg-[#2E63D6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
                >
                  <span>{note.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {note.sections.map((section) => (
                  <div key={section.heading} className="space-y-2">
                    <h3 className="font-display text-base font-bold text-[#15191D]">
                      {section.heading}
                    </h3>
                    <p className="text-sm text-[#5A6067] leading-relaxed">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="pt-6 border-t border-[#DFDDD6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#5A6067]">
            Further technical writing will follow when public code and
            repeatable measurements can support it.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="text-xs font-semibold text-[#2E63D6] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            Talk through a problem →
          </button>
        </div>
      </div>
    </div>
  );
}
