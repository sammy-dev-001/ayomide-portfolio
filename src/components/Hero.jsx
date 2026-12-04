import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Github, Linkedin, Mail, ArrowDown, ChevronRight } from 'lucide-react';
import { PERSONAL, PROJECTS } from '../data/portfolio';

// ─── Magnetic Hook ────────────────────────────────────────────────────────────
function useMagnetic(strength = 0.25) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0px, 0px)';
  };

  return { ref, onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave };
}

function XIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4l16 16" />
      <path d="M20 4L4 20" />
    </svg>
  );
}

// ─── Right Column: Abstract Device Frame ─────────────────────────────────────
function DeviceFrame({ onCmdOpen }) {
  const chips = [
    { label: 'React Native', top: '8%', left: '-4%', rotate: '-2deg' },
    { label: 'Socket.io', top: '20%', right: '-3%', rotate: '2deg' },
    { label: 'Next.js 16', bottom: '26%', left: '-3%', rotate: '1.5deg' },
    { label: 'TypeScript', bottom: '12%', right: '-2%', rotate: '-1.5deg' },
  ];

  const codeLines = [
    { text: 'const engineer = {', accent: false },
    { text: `  name: "${PERSONAL.name}",`, accent: false },
    { text: `  base: "${PERSONAL.locationShort}",`, accent: false },
    { text: `  shipped: "${PROJECTS.length} flagship builds",`, accent: false },
    {
      text: `  status: "${PERSONAL.available ? 'Available for roles' : 'Booked'}",`,
      accent: true,
      status: PERSONAL.available,
    },
    { text: '};', accent: false },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center py-6">
      {/* Hairline grid background */}
      <div
        className="absolute inset-0 pointer-events-none rounded opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Browser window mockup */}
      <div
        className="device-frame relative w-full max-w-sm rounded-md overflow-hidden transition-colors duration-300 shadow-xl"
        style={{
          border: '1px solid var(--border-strong)',
          background: 'var(--surface)',
        }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 px-3.5 py-2.5 border-b transition-colors duration-300"
          style={{
            background: 'var(--surface-hover)',
            borderColor: 'var(--border)',
          }}
        >
          <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: '#FF5F57' }} />
          <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: '#FFBD2E' }} />
          <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: '#28C840' }} />
          {/* Interactive URL bar -> triggers Command Palette */}
          <button
            type="button"
            onClick={onCmdOpen}
            aria-label="Open command palette"
            className="flex-1 ml-2 h-5 rounded flex items-center justify-between px-2.5 transition-colors duration-150 cursor-pointer"
            style={{
              background: 'var(--surface-subtle)',
              border: '1px solid var(--border)',
            }}
          >
            <span className="font-mono text-[10px] tracking-tight" style={{ color: 'var(--muted)' }}>
              ayomide.dev/craft
            </span>
            <span className="font-mono text-[9px] opacity-65" style={{ color: 'var(--accent)' }}>
              ⌘K
            </span>
          </button>
        </div>

        {/* Code body */}
        <div className="p-4 font-mono text-[12px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          {codeLines.map((line, i) => (
            <div
              key={i}
              className="flex items-center px-2 py-0.5 rounded-sm transition-colors duration-150"
              style={{
                borderLeft: line.accent ? '2px solid var(--accent)' : '2px solid transparent',
                background: line.accent ? 'rgba(255,77,0,0.06)' : 'transparent',
                color: line.accent ? 'var(--ink)' : 'var(--muted)',
              }}
            >
              <span className="font-mono select-none w-5 text-[10px] opacity-40">0{i + 1}</span>
              {line.status && (
                <span className="w-1.5 h-1.5 rounded-full bg-status inline-block mr-1.5 animate-pulse" />
              )}
              <span className="font-medium">{line.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating chips (Desktop) */}
      {chips.map((chip, idx) => (
        <div
          key={idx}
          className="absolute hidden sm:inline-flex items-center px-2.5 py-1 rounded text-[10px] font-mono shadow-sm transition-colors duration-300 select-none pointer-events-none"
          style={{
            top: chip.top,
            left: chip.left,
            right: chip.right,
            bottom: chip.bottom,
            transform: `rotate(${chip.rotate})`,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            color: 'var(--muted)',
          }}
        >
          {chip.label}
        </div>
      ))}
    </div>
  );
}

// ─── Hero Main Component ──────────────────────────────────────────────────────
export default function Hero({ onCopyEmail, onCmdOpen }) {
  const sectionRef = useRef(null);
  const primaryBtn = useMagnetic(0.2);
  const secondaryBtn = useMagnetic(0.2);

  // GSAP animation with matchMedia for 60fps mobile
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop animation
      mm.add('(min-width: 768px)', () => {
        gsap.fromTo(
          '.hero-line',
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            delay: 0.1,
          }
        );

        gsap.fromTo(
          '.device-frame',
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            delay: 0.35,
          }
        );
      });

      // Mobile animation (lighter & faster, no heavy x-shifts)
      mm.add('(max-width: 767px)', () => {
        gsap.fromTo(
          '.hero-line',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: 'power2.out',
            delay: 0.05,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] pt-24 sm:pt-28 md:pt-36 pb-16 px-4 sm:px-6 md:px-10 lg:px-16 transition-colors duration-300 flex items-center"
      style={{
        background: 'var(--canvas)',
      }}
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row lg:items-center lg:gap-16">
        {/* LEFT COLUMN: Editorial Text */}
        <div className="flex-1 lg:w-[58%]">
          {/* 1. METADATA ROW */}
          <div className="hero-line flex flex-wrap items-center gap-2 sm:gap-3 mb-6">
            <span
              className="font-mono text-[10px] sm:text-[11px] tracking-wider uppercase"
              style={{ color: 'var(--muted)' }}
            >
              {PERSONAL.locationShort} • {PERSONAL.coords}
            </span>

            <span className="hidden sm:inline" style={{ color: 'var(--border-strong)' }}>
              —
            </span>

            {/* Tiny 36x36 architectural portrait badge + Status Pill */}
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-sm overflow-hidden flex-shrink-0 shadow-sm transition-transform duration-200 hover:scale-105"
                style={{
                  border: '1px solid var(--border-strong)',
                  background: 'var(--surface)',
                }}
                title={PERSONAL.name}
              >
                <img
                  src="/images/ayomide.jpg?v=2"
                  alt={PERSONAL.name}
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: '74% 30%',
                    transform: 'scale(1.45)',
                    transformOrigin: '74% 34%',
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              {PERSONAL.available && (
                <span className="status-pill text-[10px] sm:text-xs">
                  <span className="status-dot" />
                  <span>{PERSONAL.status}</span>
                </span>
              )}
            </div>
          </div>

          {/* 2. OVERSIZED EDITORIAL HEADLINE (FLUID CLAMP) */}
          <h1
            className="font-extrabold tracking-tighter leading-[1.04] mb-6"
            style={{ color: 'var(--ink)' }}
          >
            {PERSONAL.headlineLines.map((segments, lineIdx) => (
              <span
                key={lineIdx}
                className={`hero-line block ${lineIdx === 0
                  ? 'text-[clamp(2.35rem,6.8vw,5.2rem)] font-sans'
                  : 'text-[clamp(2.15rem,6.2vw,4.8rem)]'
                  }`}
                style={{ letterSpacing: '-0.03em' }}
              >
                {segments.map((seg, segIdx) => (
                  <span key={segIdx}>
                    {segIdx > 0 && ' '}
                    {seg.italic ? (
                      <em
                        className="font-serif-italic font-normal mr-1.5 transition-colors duration-300"
                        style={{
                          color: 'var(--accent)',
                          fontStyle: 'italic',
                        }}
                      >
                        {seg.text}
                      </em>
                    ) : (
                      <span className="font-sans font-extrabold">{seg.text}</span>
                    )}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          {/* 3. GROUNDED SUBCOPY */}
          <div className="hero-line mb-8">
            <p
              className="text-sm sm:text-base font-normal max-w-xl leading-relaxed"
              style={{ color: 'var(--muted)' }}
            >
              {PERSONAL.bio}
            </p>
          </div>

          {/* 4. DUAL CTA BUTTONS (Touch-first min 44px) */}
          <div className="hero-line flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
            <button
              ref={primaryBtn.ref}
              onMouseMove={primaryBtn.onMouseMove}
              onMouseLeave={primaryBtn.onMouseLeave}
              onClick={() => scrollTo('contact')}
              className="btn-primary touch-target cursor-pointer font-sans"
            >
              <span>Start a Project</span>
              <ChevronRight size={16} strokeWidth={2} />
            </button>

            <button
              ref={secondaryBtn.ref}
              onMouseMove={secondaryBtn.onMouseMove}
              onMouseLeave={secondaryBtn.onMouseLeave}
              onClick={() => scrollTo('work')}
              className="btn-secondary touch-target cursor-pointer font-sans"
            >
              <ArrowDown size={15} strokeWidth={1.75} />
              <span>Selected Work</span>
            </button>
          </div>

          {/* 5. ICON LINKS ROW (All min 44px touch targets) */}
          <div className="hero-line flex items-center gap-3">
            {PERSONAL.github && (
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub Profile (${PERSONAL.githubHandle})`}
                className="touch-target rounded p-2.5 transition-colors duration-150 hover:border-accent"
                style={{
                  color: 'var(--muted)',
                  border: '1px solid var(--border)',
                  background: 'var(--surface)',
                }}
              >
                <Github size={18} strokeWidth={1.75} />
              </a>
            )}

            {PERSONAL.linkedin && (
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn Profile (${PERSONAL.name})`}
                className="touch-target rounded p-2.5 transition-colors duration-150 hover:border-accent"
                style={{
                  color: 'var(--muted)',
                  border: '1px solid var(--border)',
                  background: 'var(--surface)',
                }}
              >
                <Linkedin size={18} strokeWidth={1.75} />
              </a>
            )}

            {PERSONAL.twitter && (
              <a
                href={PERSONAL.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`X Profile (${PERSONAL.name})`}
                className="touch-target rounded p-2.5 transition-colors duration-150 hover:border-accent"
                style={{
                  color: 'var(--muted)',
                  border: '1px solid var(--border)',
                  background: 'var(--surface)',
                }}
              >
                <XIcon size={17} />
              </a>
            )}

            <button
              onClick={onCopyEmail}
              aria-label="Copy Email address to clipboard"
              className="touch-target rounded p-2.5 transition-colors duration-150 cursor-pointer hover:border-accent"
              style={{
                color: 'var(--muted)',
                border: '1px solid var(--border)',
                background: 'var(--surface)',
              }}
            >
              <Mail size={18} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Device Preview (Hidden on small mobile, visible on tablet/desktop) */}
        <div className="hidden md:flex flex-1 lg:w-[42%] justify-center items-center mt-12 lg:mt-0">
          <DeviceFrame onCmdOpen={onCmdOpen} />
        </div>
      </div>
    </section>
  );
}
