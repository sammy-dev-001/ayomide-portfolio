import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Smartphone, Music } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import ProjectMedia from './ProjectMedia';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────── Project Card ─────────────────────────── */

function ProjectCard({ project, height, onProjectOpen, imagePosition = 'object-center' }) {
  return (
    <div
      onClick={() => onProjectOpen(project)}
      className="project-card card group relative cursor-pointer overflow-hidden flex flex-col justify-between transition-all duration-300"
      style={{ minHeight: height || '340px' }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onProjectOpen(project);
        }
      }}
      aria-label={`Open case study: ${project.title}`}
    >
      {/* Top: Product reference imagery */}
      <div className="project-preview w-full h-44 sm:h-52 relative border-b" style={{ borderColor: 'var(--border)' }}>
        <ProjectMedia
          project={project}
          priority={project.index === '01'}
          imageClassName={`${imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
        />
      </div>

      {/* Bottom: Project Metadata & Summary */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
        <div>
          {/* Index, Year & Category Bar */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="project-index text-xs font-semibold">
                {project.index}
              </span>
              {project.year && (
                <span className="font-mono text-[10px]" style={{ color: 'var(--muted)' }}>
                  / {project.year}
                </span>
              )}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-right" style={{ color: 'var(--muted)' }}>
              {project.category}
            </span>
          </div>

          {/* Project Title */}
          <h3
            className="text-lg sm:text-xl font-bold tracking-tight mb-1 font-sans group-hover:text-accent transition-colors duration-150"
            style={{ color: 'var(--ink)' }}
          >
            {project.title}
          </h3>

          {/* Subtitle */}
          <p className="text-xs font-medium mb-3 font-sans" style={{ color: 'var(--muted)' }}>
            {project.subtitle}
          </p>

          {/* Summary */}
          <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--muted)' }}>
            {project.summary}
          </p>
        </div>

        {/* Stack pills & CTA */}
        <div className="pt-4 mt-auto">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {(project.stack || []).slice(0, 4).map((tech, i) => (
              <span key={i} className="chip text-[10px]">
                {tech}
              </span>
            ))}
            {(project.stack || []).length > 4 && (
              <span className="text-[10px] font-mono self-center px-1" style={{ color: 'var(--muted)' }}>
                +{project.stack.length - 4}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
            <span className="font-mono text-xs font-medium flex items-center gap-1 group-hover:underline" style={{ color: 'var(--accent)' }}>
              <span>Case Study</span>
              <ArrowUpRight size={13} strokeWidth={2} />
            </span>

            {project.embedded ? (
              <span className="flex items-center gap-1 text-[11px] font-mono" style={{ color: 'var(--accent)' }}>
                <Music size={12} strokeWidth={1.75} />
                <span>Interactive</span>
              </span>
            ) : project.live ? (
              <span className="flex items-center gap-1.5 text-[11px] font-mono" style={{ color: 'var(--muted)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-status" />
                <span>Live</span>
              </span>
            ) : (
              project.mobileOnly && (
                <span className="flex items-center gap-1 text-[11px] font-mono" style={{ color: 'var(--muted)' }}>
                  <Smartphone size={12} strokeWidth={1.75} />
                  <span>Mobile</span>
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Works Section ─────────────────────────── */

export default function Works({ onProjectOpen }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const cards = sectionRef.current?.querySelectorAll('.project-card');
        if (!cards) return;

        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                toggleActions: 'play none none none',
              },
            }
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const [p01, p02, p03, p04, p05, p06, ...restProjects] = PROJECTS;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="py-20 sm:py-28 px-4 sm:px-6 md:px-10 lg:px-16 transition-colors duration-300"
      style={{ background: 'var(--canvas)' }}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-10 sm:mb-12">
          <span className="section-label whitespace-nowrap">
            SELECTED WORKS ({String(PROJECTS.length).padStart(2, '0')})
          </span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="flex flex-col gap-4 sm:gap-6">
          {/* Row 1: Full-width Hero Flagship */}
          {p01 && (
            <div className="w-full">
              <ProjectCard project={p01} height="390px" imagePosition="object-top" onProjectOpen={onProjectOpen} />
            </div>
          )}

          {/* Row 2: 58% / 42% split */}
          {(p02 || p03) && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
              {p02 && (
                <div className="md:col-span-7">
                  <ProjectCard project={p02} height="340px" onProjectOpen={onProjectOpen} />
                </div>
              )}
              {p03 && (
                <div className="md:col-span-5">
                  <ProjectCard project={p03} height="340px" onProjectOpen={onProjectOpen} />
                </div>
              )}
            </div>
          )}

          {/* Row 3: 42% / 58% split */}
          {(p04 || p05) && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
              {p04 && (
                <div className="md:col-span-5">
                  <ProjectCard project={p04} height="340px" onProjectOpen={onProjectOpen} />
                </div>
              )}
              {p05 && (
                <div className="md:col-span-7">
                  <ProjectCard project={p05} height="340px" onProjectOpen={onProjectOpen} />
                </div>
              )}
            </div>
          )}

          {/* Row 4: Full-width Creative Engineering Showcase */}
          {p06 && (
            <div className="w-full">
              <ProjectCard project={p06} height="330px" imagePosition="object-top" onProjectOpen={onProjectOpen} />
            </div>
          )}

          {/* Overflow grid if additional projects are added later */}
          {restProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {restProjects.map((proj) => (
                <ProjectCard key={proj.id} project={proj} height="330px" onProjectOpen={onProjectOpen} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
