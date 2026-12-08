import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ARCHITECTURE_BLUEPRINTS,
  CAPABILITIES,
  EXPERIENCE,
  KPI_METRICS,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  TESTIMONIALS,
  WRITINGS,
  WritingItem,
} from './data/portfolio';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { ProjectDiagram } from './components/ProjectDiagram';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ArticleModal } from './components/ArticleModal';
import { ContactSection } from './components/ContactSection';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Distributed Systems',
  'Product & UI',
  'Data & Pipelines',
];

const MARQUEE_ITEMS = [
  'Selected Systems',
  'Distributed Backends',
  'TypeScript & Rust',
  'PostgreSQL Architecture',
  'Edge Interfaces',
  '2027 Portfolio',
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeBlueprintId, setActiveBlueprintId] = useState<string>(
    ARCHITECTURE_BLUEPRINTS[0].id
  );
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<WritingItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeBlueprint = useMemo(() => {
    return (
      ARCHITECTURE_BLUEPRINTS.find((bp) => bp.id === activeBlueprintId) ||
      ARCHITECTURE_BLUEPRINTS[0]
    );
  }, [activeBlueprintId]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Header onContactClick={() => scrollToSection('contact')} />

      <main>
        {/* 1. Split-Screen Hero + Full-Width KPI Strip */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Typographic Hierarchy */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
                <div className="space-y-5">
                  <p className="text-xs font-mono text-slate-500 flex flex-wrap items-center gap-2">
                    <span className="text-slate-900 font-medium">{PROFILE.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{PROFILE.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{PROFILE.year} Edition</span>
                  </p>

                  <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-slate-900 [text-wrap:balance]">
                    Engineering resilient distributed systems and refined web interfaces.
                  </h1>

                  <p className="text-base text-slate-600 leading-[1.65] max-w-xl">
                    I design and ship full-stack software where strict backend
                    reliability meets instantaneous frontend ergonomics—from
                    partitioned Postgres ledgers to 60 fps operational workbenches.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('work')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('architecture')}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-700 hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>Inspect Architecture</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right Column: Matching Height Visual Container */}
              <div className="lg:col-span-6">
                <div className="h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-white">
                  <ResilientImage
                    src={PROFILE.heroImage}
                    alt={PROFILE.heroImageAlt}
                    title={`${PROFILE.name} — ${PROFILE.role}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column KPI Strip Below Hero Split */}
            <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {KPI_METRICS.map((kpi) => (
                <div key={kpi.label} className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                    {kpi.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-800">
                    {kpi.label}
                  </div>
                  <div className="text-xs text-slate-500">{kpi.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-y border-slate-200 bg-white py-3 overflow-hidden select-none"
        >
          <div className="flex whitespace-nowrap w-max animate-marquee text-xs font-mono text-slate-500">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8">
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                    <span>{item}</span>
                    <span className="text-slate-300">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 2. Selected Works Bento Grid */}
        <section id="work" className="py-20 sm:py-24">
          <div className="max-w-[1200px] mx-auto px-6 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                  Selected production systems
                </h2>
                <p className="text-[15px] text-slate-600 leading-relaxed">
                  Case studies across distributed control planes, columnar browser
                  workbenches, and zero-drift schema tooling. Select any card to
                  inspect benchmarks.
                </p>
              </div>

              {/* Segmented Filter Control */}
              <div
                role="tablist"
                aria-label="Filter projects by discipline"
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, idx) => {
                const isWide = selectedCategory === 'All' && idx === 0;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className={`group text-left bg-white border border-slate-200 hover:border-slate-300 rounded-2xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                      isWide ? 'lg:col-span-2' : 'col-span-1'
                    }`}
                  >
                    {/* Visual Slot */}
                    <div
                      className={`w-full overflow-hidden bg-slate-100 border-b border-slate-200 ${
                        isWide ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                      }`}
                    >
                      {project.image ? (
                        <ResilientImage
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          title={project.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : project.diagramType ? (
                        <ProjectDiagram type={project.diagramType} />
                      ) : null}
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-2.5">
                        {/* Unboxed Metadata */}
                        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                          <span>{project.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-[#2563EB] transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                        <span className="text-xs font-medium text-slate-800 truncate">
                          {project.outcome}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0">
                          <span>Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Architecture & Capabilities */}
        <section
          id="architecture"
          className="py-20 sm:py-24 bg-white border-y border-slate-200"
        >
          <div className="max-w-[1200px] mx-auto px-6 space-y-16">
            {/* Editorial Capability Columns */}
            <div className="space-y-8">
              <div className="max-w-2xl space-y-2">
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                  Full-stack engineering disciplines
                </h2>
                <p className="text-[15px] text-slate-600 leading-relaxed">
                  End-to-end ownership from browser rendering budgets to SQL
                  query plans and multi-region deployment rings.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-2xl divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-[#F8FAFC]">
                {CAPABILITIES.map((cap) => (
                  <div
                    key={cap.index}
                    className="p-6 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-3">
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {cap.index} {cap.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {cap.summary}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-4 border-t border-slate-200">
                      <p className="text-xs font-mono text-slate-500">
                        {cap.technologies.join(' / ')}
                      </p>
                      <p className="text-xs font-medium text-slate-800">
                        {cap.guarantee}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive System Blueprint Inspector */}
            <div className="space-y-6 pt-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                    Reference System Blueprint
                  </h3>
                  <p className="text-sm text-slate-600">
                    Inspect how requests, state sync, and deployments are
                    structured across production services.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="System blueprint views"
                  className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit"
                >
                  {ARCHITECTURE_BLUEPRINTS.map((bp) => {
                    const isActive = bp.id === activeBlueprint.id;
                    return (
                      <button
                        key={bp.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveBlueprintId(bp.id)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                          isActive
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {bp.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border border-slate-200 rounded-2xl bg-[#F8FAFC] p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-3">
                    <h4 className="font-display text-xl font-bold text-slate-900 [text-wrap:balance]">
                      {activeBlueprint.headline}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {activeBlueprint.description}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-200">
                      <span className="font-semibold text-slate-800">
                        Design Trade-off:{' '}
                      </span>
                      {activeBlueprint.tradeoff}
                    </p>
                  </div>

                  <div className="lg:col-span-7 divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
                    {activeBlueprint.layers.map((layer) => (
                      <div
                        key={layer.tier}
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                            <span className="font-semibold text-[#2563EB]">
                              {layer.tier}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-900 font-medium">
                              {layer.component}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600">{layer.detail}</p>
                        </div>

                        <div className="font-mono text-xs font-semibold text-slate-800 tabular-nums whitespace-nowrap shrink-0">
                          {layer.latency}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Experience, Attributable Proof & Writing */}
        <section id="experience" className="py-20 sm:py-24">
          <div className="max-w-[1200px] mx-auto px-6 space-y-20">
            {/* Experience Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4 space-y-3">
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                  Engineering tenure
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Eight years leading full-stack architecture across cloud
                  infrastructure, institutional clearing, and fleet telemetry.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
                {EXPERIENCE.map((item) => (
                  <div
                    key={`${item.company}-${item.period}`}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                  >
                    <div className="sm:col-span-3 font-mono text-xs text-slate-500 tabular-nums pt-1">
                      {item.period}
                    </div>
                    <div className="sm:col-span-9 space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          {item.role} · {item.company}
                        </h3>
                        <span className="text-xs text-slate-500">
                          {item.location}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.summary}
                      </p>
                      <p className="text-xs font-medium text-slate-800">
                        Key Deliverable: {item.deliverable}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Attributable Testimonials (Adjacent Proof) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="p-6 sm:p-8 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between gap-6"
                >
                  <p className="text-[15px] text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {item.author}
                      </div>
                      <div className="text-xs text-slate-500">
                        {item.role}, {item.organization}
                      </div>
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      {item.context}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>

            {/* Technical Writing */}
            <div id="writing" className="space-y-8 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                    Technical notes
                  </h2>
                  <p className="text-sm text-slate-600">
                    Field notes on columnar browser storage, Postgres outbox
                    workers, and typed schema tooling.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {WRITINGS.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="group text-left p-6 bg-white border border-slate-200 hover:border-slate-300 rounded-2xl flex flex-col justify-between gap-6 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                        <span>{article.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-[#2563EB] transition-colors [text-wrap:balance]">
                        {article.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                      <span>Read Note</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Contact & Project Inquiry */}
        <ContactSection />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC] py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {PROFILE.year} {PROFILE.name}. Full Stack Systems Engineering.
          </div>
          <div className="flex items-center gap-6">
            <a href="#work" className="hover:text-slate-900 transition-colors">
              Work
            </a>
            <a
              href="#architecture"
              className="hover:text-slate-900 transition-colors"
            >
              Architecture
            </a>
            <a
              href="#experience"
              className="hover:text-slate-900 transition-colors"
            >
              Experience
            </a>
            <a href="#top" className="hover:text-slate-900 transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </div>
  );
}
