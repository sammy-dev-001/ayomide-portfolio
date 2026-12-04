/* ─────────────────────────── Shared Project Visual Previews ─────────────────────────── */

export function EduFiPreview() {
  return (
    <div
      className="w-full h-full flex items-center justify-center gap-4 p-6 relative transition-colors duration-300"
      style={{ background: 'var(--preview-bg)' }}
    >
      {/* Left phone */}
      <div
        className="w-24 sm:w-28 h-44 rounded-2xl flex flex-col p-2.5 gap-1.5 relative overflow-hidden transition-colors duration-300 shadow-md"
        style={{
          border: '1px solid var(--border-strong)',
          background: 'var(--preview-inner)',
        }}
      >
        <div
          className="w-8 h-1 rounded-full self-center mb-1"
          style={{ background: 'var(--border-strong)' }}
        />
        <div className="flex items-center gap-1.5 text-[9px] font-mono" style={{ color: 'var(--muted)' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-status" />
          <span>GPA: 3.8</span>
        </div>
        <div
          className="rounded p-1.5 text-[9px] font-mono font-medium"
          style={{
            background: 'rgba(255,77,0,0.08)',
            border: '1px solid rgba(255,77,0,0.2)',
            color: 'var(--accent)',
          }}
        >
          AI Advisor
        </div>
        <div className="flex-1" />
        {[0.4, 0.6, 0.35].map((w, i) => (
          <div
            key={i}
            className="h-1 rounded-sm"
            style={{
              background: 'var(--border)',
              width: `${w * 100}%`,
            }}
          />
        ))}
        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{ background: 'var(--accent)' }}
        />
      </div>

      {/* Right phone — timetable */}
      <div
        className="w-24 sm:w-28 h-44 rounded-2xl flex flex-col p-2.5 gap-1.5 relative overflow-hidden transition-colors duration-300 shadow-md"
        style={{
          border: '1px solid var(--border-strong)',
          background: 'var(--preview-inner)',
        }}
      >
        <div
          className="w-8 h-1 rounded-full self-center mb-1"
          style={{ background: 'var(--border-strong)' }}
        />
        {[
          { opacity: 0.7, w: '90%' },
          { opacity: 0.5, w: '70%' },
          { opacity: 0.6, w: '85%' },
          { opacity: 0.4, w: '55%' },
          { opacity: 0.55, w: '75%' },
          { opacity: 0.45, w: '65%' },
        ].map((row, i) => (
          <div
            key={i}
            className="h-3.5 rounded-sm"
            style={{
              background: 'var(--accent)',
              opacity: row.opacity,
              width: row.w,
            }}
          />
        ))}
      </div>

      {/* Bottom badge */}
      <div
        className="absolute bottom-2.5 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-wider uppercase px-2 py-0.5 rounded whitespace-nowrap"
        style={{
          color: 'var(--muted)',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
        }}
      >
        iOS · Android · Web
      </div>
    </div>
  );
}

export function PlayRavePreview() {
  const games = ['Ludo', 'Scrabble', 'Whot!', 'Imposter', 'Math Blitz', 'Draw Battle'];
  const accent = 2;
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-5 gap-2.5 transition-colors duration-300"
      style={{ background: 'var(--preview-bg)' }}
    >
      <div className="flex items-center gap-2 font-mono text-[9px] tracking-wider uppercase" style={{ color: 'var(--muted)' }}>
        <span className="w-1.5 h-1.5 rounded-full bg-status" />
        <span>30 Engines · Socket.io</span>
      </div>
      <div
        className="grid grid-cols-3 gap-1 rounded-md overflow-hidden w-64 shadow-md transition-colors duration-300"
        style={{
          background: 'var(--border)',
          border: '1px solid var(--border)',
        }}
      >
        {games.map((g, i) => (
          <div
            key={i}
            className="p-2 flex items-center justify-center text-[10px] font-mono text-center min-h-[40px] transition-colors duration-150"
            style={{
              background: i === accent ? 'rgba(255,77,0,0.1)' : 'var(--preview-inner)',
              border: i === accent ? '1px solid var(--accent)' : '1px solid transparent',
              color: i === accent ? 'var(--accent)' : 'var(--muted)',
              fontWeight: i === accent ? 600 : 400,
            }}
          >
            {g}
          </div>
        ))}
      </div>
    </div>
  );
}

export function RawSharePreview() {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-6 gap-3.5 transition-colors duration-300"
      style={{ background: 'var(--preview-bg)' }}
    >
      <div
        className="w-full max-w-[240px] h-20 rounded-lg flex flex-col items-center justify-center gap-1.5 transition-colors duration-300"
        style={{
          border: '1.5px dashed var(--border-strong)',
          background: 'var(--preview-inner)',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--muted)' }}>
          <polyline points="16 16 12 12 8 16" />
          <line x1="12" y1="12" x2="12" y2="21" />
          <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
        </svg>
        <span className="text-[10px] font-mono" style={{ color: 'var(--muted)' }}>
          Drop photos → R2 CDN
        </span>
      </div>

      <div className="flex gap-1.5 items-center">
        {[0.8, 1, 0.6].map((o, i) => (
          <div
            key={i}
            className="w-12 h-9 rounded-sm shadow-sm flex items-end p-1"
            style={{
              background: 'var(--surface-hover)',
              border: '1px solid var(--border)',
              opacity: o,
            }}
          >
            {i === 1 && (
              <span className="font-mono text-[7px] uppercase" style={{ color: 'var(--accent)' }}>
                EXIF
              </span>
            )}
          </div>
        ))}
      </div>

      <div
        className="w-48 h-1 rounded-full overflow-hidden"
        style={{ background: 'var(--border)' }}
      >
        <div className="w-3/5 h-full rounded-full" style={{ background: 'var(--accent)' }} />
      </div>
    </div>
  );
}

export function TeamBotPreview() {
  const bubbles = [
    { side: 'left', text: '/tasks' },
    { side: 'right', text: '3 tasks due today' },
    { side: 'left', text: 'Who is on UI review?' },
    { side: 'right', text: '@Tunde · @Ada assigned' },
  ];
  return (
    <div
      className="w-full h-full flex flex-col justify-center p-6 gap-2 transition-colors duration-300"
      style={{ background: 'var(--preview-bg)' }}
    >
      <div className="flex items-center gap-1.5 mb-1">
        <div className="w-2 h-2 rounded-full" style={{ background: '#FF5F57' }} />
        <div className="w-2 h-2 rounded-full" style={{ background: '#FFBD2E' }} />
        <div className="w-2 h-2 rounded-full" style={{ background: '#28C840' }} />
        <span className="font-mono text-[10px] ml-2" style={{ color: 'var(--muted)' }}>
          TeamBot · WhatsApp
        </span>
      </div>
      {bubbles.map((b, i) => (
        <div
          key={i}
          className="flex"
          style={{ justifyContent: b.side === 'right' ? 'flex-end' : 'flex-start' }}
        >
          <div
            className="max-w-[75%] px-3 py-1.5 rounded text-[11px] font-mono shadow-sm"
            style={{
              background: b.side === 'right' ? 'rgba(255,77,0,0.1)' : 'var(--preview-inner)',
              border: b.side === 'right' ? '1px solid rgba(255,77,0,0.2)' : '1px solid var(--border)',
              color: b.side === 'right' ? 'var(--accent)' : 'var(--ink)',
            }}
          >
            {b.text}
          </div>
        </div>
      ))}
    </div>
  );
}

export function BudgetToolPreview() {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-5 gap-3 transition-colors duration-300"
      style={{ background: 'var(--preview-bg)' }}
    >
      {/* Android Home Screen Widget Mock */}
      <div
        className="w-full max-w-[270px] rounded-xl p-3 flex items-center justify-between shadow-md"
        style={{
          background: 'var(--preview-inner)',
          border: '1px solid var(--border-strong)',
        }}
      >
        <div className="flex flex-col">
          <span className="font-mono text-[9px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
            Android Widget
          </span>
          <span className="font-mono text-sm font-bold" style={{ color: 'var(--ink)' }}>
            ₦142,500
          </span>
        </div>
        <div
          className="px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold"
          style={{
            background: 'rgba(255,77,0,0.12)',
            border: '1px solid rgba(255,77,0,0.3)',
            color: 'var(--accent)',
          }}
        >
          + Quick Add
        </div>
      </div>

      {/* NLP Parse Line */}
      <div
        className="w-full max-w-[270px] rounded-md px-3 py-2 flex items-center justify-between font-mono text-[10px]"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
        }}
      >
        <span style={{ color: 'var(--ink)' }}>&ldquo;Danfo 500 + Lunch 2k&rdquo;</span>
        <span style={{ color: 'var(--accent)' }}>→ SQLite</span>
      </div>
    </div>
  );
}

export function KineticStringsPreview() {
  const strings = [
    { color: '#f3c677' },
    { color: '#e8b05a' },
    { color: '#d9933c' },
    { color: '#cc7c28' },
    { color: '#c17020' },
    { color: '#bc7d33' },
  ];
  const orbString = 2;
  const orbX = 0.6;
  const W = 280;

  return (
    <div
      className="w-full h-full flex flex-col justify-between p-6 transition-colors duration-300"
      style={{ background: 'var(--preview-bg)' }}
    >
      <svg width="100%" height="105" viewBox={`0 0 ${W} 105`} style={{ overflow: 'visible' }}>
        {strings.map((str, i) => {
          const y = 12 + i * 16;
          const isOrb = i === orbString;
          const midY = isOrb ? y - 6 : y;
          const d = `M 10 ${y} Q ${W * orbX} ${midY} ${W - 10} ${y}`;
          return (
            <g key={i}>
              <path d={d} stroke={str.color} strokeWidth={1.4} fill="none" opacity={0.85} />
              {isOrb && (
                <circle cx={W * orbX} cy={midY} r={5} fill="var(--accent)" />
              )}
            </g>
          );
        })}
      </svg>

      <div className="w-full">
        <div className="flex flex-col gap-1 w-full opacity-40">
          {[0, 1, 2, 3, 4].map((n) => (
            <div key={n} className="w-full h-px" style={{ background: 'var(--ink)' }} />
          ))}
        </div>
        <div className="flex items-center justify-between mt-2 font-mono text-[9px]" style={{ color: 'var(--muted)' }}>
          <span>Standard Tuning (E2–E4)</span>
          <span style={{ color: 'var(--accent)' }}>Web Audio API</span>
        </div>
      </div>
    </div>
  );
}

export const PREVIEW_COMPONENTS = {
  edufi: EduFiPreview,
  playrave: PlayRavePreview,
  rawshare: RawSharePreview,
  teambot: TeamBotPreview,
  'budget-tool': BudgetToolPreview,
  'kinetic-strings': KineticStringsPreview,
};

export function ProjectPreview({ projectId }) {
  const Comp = PREVIEW_COMPONENTS[projectId] || EduFiPreview;
  return <Comp />;
}
