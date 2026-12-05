'use client';

import type { Project, ProjectPreviewKind } from '@/data/projects';

interface ProjectCursorPreviewProps {
  project: Project | null;
  x:       number;
  y:       number;
  visible: boolean;
}

export function PreviewVisual({ kind }: { kind: ProjectPreviewKind }) {
  if (kind === 'fleet') {
    return (
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[10px]" style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>
          <span>FLEET KPI · MYSQL</span>
          <span style={{ color: 'var(--color-success)' }}>● RAG ONLINE</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            ['UTIL', '92%'],
            ['OAUTH', 'SSO'],
            ['PAY', 'HMAC'],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded px-2 py-1.5"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--color-text-muted)' }}>{k}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-text-primary)' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'video') {
    return (
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[10px]" style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>
          <span>EDITPLAN · FFMPEG</span>
          <span>00:14:22</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="h-2.5 rounded-sm w-full" style={{ background: 'linear-gradient(90deg, rgba(97,218,251,0.35) 0%, rgba(168,85,247,0.35) 65%, rgba(255,255,255,0.08) 65%)' }} />
          <div className="h-2 rounded-sm w-4/5" style={{ background: 'rgba(255,255,255,0.14)' }} />
          <div className="h-1.5 rounded-sm w-3/5" style={{ background: 'rgba(34,197,94,0.28)' }} />
        </div>
      </div>
    );
  }

  if (kind === 'forge') {
    return (
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[10px]" style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>
          <span>FORGE · FASTAPI</span>
          <span style={{ color: '#ff6a00' }}>● 8 KB MODULES</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            ['API', 'REST'],
            ['UI', 'STREAMLIT'],
            ['MODE', 'XP + QUIZ'],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded px-2 py-1.5"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--color-text-muted)' }}>{k}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--color-text-primary)' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'automl') {
    return (
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[10px]" style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>
          <span>LEADERBOARD · F1</span>
          <span>AUTO-EDA</span>
        </div>
        <div className="flex items-end gap-1.5 h-10 pt-1">
          {[42, 68, 84, 94, 76].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{
                height: `${h}%`,
                background: i === 3 ? 'rgba(168,85,247,0.6)' : 'rgba(255,255,255,0.14)',
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-3 flex flex-col gap-2">
      <div className="flex items-center justify-between text-[10px]" style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>
        <span>HAND MESH · 21 PTS</span>
        <span style={{ color: 'var(--color-success)' }}>ACTIVE</span>
      </div>
      <div className="flex items-center justify-center gap-2 py-1">
        {[1, 2, 3, 4, 5].map((dot) => (
          <span
            key={dot}
            className="w-2 h-2 rounded-full"
            style={{
              background: dot === 3 ? 'var(--color-success)' : 'rgba(255,255,255,0.35)',
              boxShadow: dot === 3 ? '0 0 10px rgba(34,197,94,0.6)' : undefined,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Floating cursor-following project preview card rendered on pointer hover.
 */
export function ProjectCursorPreview({ project, x, y, visible }: ProjectCursorPreviewProps) {
  if (!project) return null;

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const imageSrc = project.previewImage && project.previewImage.startsWith('/') && basePath
    ? `${basePath}${project.previewImage}`
    : project.previewImage;

  const width = 264;
  const maxLeft = typeof window !== 'undefined' ? Math.max(8, window.innerWidth - width - 12) : x + 16;
  const maxTop = typeof window !== 'undefined' ? Math.max(8, window.innerHeight - 190) : y + 16;
  const left = Math.min(maxLeft, Math.max(8, x + 18 > maxLeft ? x - width - 18 : x + 18));
  const top = Math.min(maxTop, Math.max(8, y + 18 > maxTop ? y - 170 : y + 18));

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[70] pointer-events-none transition-opacity duration-150"
      style={{
        width:     `${width}px`,
        transform: `translate3d(${left}px, ${top}px, 0)`,
        opacity:   visible ? 1 : 0,
      }}
    >
      <div
        className="rounded-xl overflow-hidden"
        style={{
          background:     'rgba(18, 18, 20, 0.94)',
          backdropFilter: 'blur(16px)',
          border:         '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow:      '0 18px 50px rgba(0, 0, 0, 0.65), 0 0 32px rgba(255, 255, 255, 0.05)',
        }}
      >
        <div
          style={{
            background:   'rgba(9, 9, 11, 0.85)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          {imageSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageSrc}
              alt=""
              className="w-full h-28 object-cover block"
            />
          ) : (
            <PreviewVisual kind={project.previewKind} />
          )}
        </div>

        <div className="px-3.5 py-3">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span
              className="truncate"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize:   '0.95rem',
                fontWeight: 600,
                color:      'var(--color-text-primary)',
              }}
            >
              {project.title}
            </span>
            <span
              className="flex-shrink-0"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize:   '0.65rem',
                color:      project.href ? 'var(--color-success)' : 'var(--color-text-secondary)',
              }}
            >
              {project.href ? 'OPEN ↗' : 'PREVIEW'}
            </span>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize:   '0.65rem',
              color:      'var(--color-text-muted)',
            }}
          >
            {project.previewTagline}
          </p>
        </div>
      </div>
    </div>
  );
}
