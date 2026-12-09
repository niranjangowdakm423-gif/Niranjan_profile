import { useEffect, useState } from 'react';
import { ArrowRight, Gauge, Github, Moon, Search, Sun, X } from 'lucide-react';
import { PROFILE, PROJECTS, type Project } from '../data/projects';

export type ScrollPreset = 'snappy' | 'silky' | 'glide';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  scrollPreset: ScrollPreset;
  onChangeScrollPreset: (preset: ScrollPreset) => void;
  onSelectProject: (project: Project) => void;
  onScrollTo: (selector: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  scrollPreset,
  onChangeScrollPreset,
  onSelectProject,
  onScrollTo,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filteredProjects = PROJECTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.shortTitle.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[12vh] px-4 bg-black/55 backdrop-blur-md"
      onClick={onClose}
      data-lenis-prevent
    >
      <div
        className="lenis-card w-full max-w-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--grid-line)]">
          <Search className="w-4 h-4 text-[var(--accent)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, toggle theme, or tune Lenis feel..."
            className="flex-1 bg-transparent outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {/* Lenis Smoothness Tuner */}
          <div className="px-2">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <Gauge className="w-3 h-3 text-[var(--accent)]" />
                LENIS SCROLL INERTIA
              </span>
              <div className="flex items-center gap-1.5">
                {(['snappy', 'silky', 'glide'] as ScrollPreset[]).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onChangeScrollPreset(preset)}
                    className={`font-mono-tech text-[10px] uppercase px-2.5 py-1 border transition-colors cursor-pointer ${
                      scrollPreset === preset
                        ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                        : 'border-[var(--grid-line)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] px-2 mb-1.5">
              QUICK ACTIONS
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onToggleTheme();
                  onClose();
                }}
                className="flex items-center justify-between px-3 py-2 text-xs font-mono-tech border border-[var(--grid-line)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                  SWITCH TO {theme === 'light' ? 'DARK' : 'LIGHT'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onScrollTo('#quant-lab');
                  onClose();
                }}
                className="flex items-center justify-between px-3 py-2 text-xs font-mono-tech border border-[var(--grid-line)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <span>OPEN QUANT SANDBOX</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Projects */}
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] px-2 mb-1.5">
              PROJECTS ({filteredProjects.length})
            </div>
            <div className="space-y-1">
              {filteredProjects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSelectProject(p);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-left hover:bg-[var(--accent)]/12 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-xs font-bold text-[var(--accent)]">
                      {p.num}
                    </span>
                    <div>
                      <div className="font-grotesk font-bold text-sm uppercase">
                        {p.name}
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {p.tagline}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[var(--text-secondary)]">
                    {p.language}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 py-2.5 border-t border-[var(--grid-line)] flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-secondary)]">
          <span>ESC TO CLOSE</span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
          >
            <Github className="w-3 h-3" />
            github.com/{PROFILE.handle}
          </a>
        </div>
      </div>
    </div>
  );
}
