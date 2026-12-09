import { Command, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/projects';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onScrollTo: (selector: string) => void;
  velocity: number;
  progress: number;
}

export function Navbar({
  theme,
  onToggleTheme,
  onOpenPalette,
  onScrollTo,
  velocity,
  progress,
}: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 lg:px-12 py-4 pointer-events-none">
      {/* Top Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-transparent z-50">
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
        />
      </div>

      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
        {/* Left Nav Links */}
        <nav className="pointer-events-auto flex items-center gap-4 sm:gap-6 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em]">
          <button
            type="button"
            onClick={() => onScrollTo('#projects')}
            data-cursor="SCROLL"
            className="hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            PROJECTS
          </button>
          <button
            type="button"
            onClick={() => onScrollTo('#quant-lab')}
            data-cursor="LAB"
            className="hidden sm:inline hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            QUANT LAB
          </button>
          <button
            type="button"
            onClick={() => onScrollTo('#capabilities')}
            data-cursor="STACK"
            className="hidden md:inline hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            CAPABILITIES
          </button>
        </nav>

        {/* Center Monogram Badge (inspired by lenis.dev center badge) */}
        <button
          type="button"
          onClick={() => onScrollTo('#hero')}
          data-cursor="TOP"
          title="Back to top"
          className="pointer-events-auto w-9 h-9 bg-[var(--accent)] text-white font-display font-extrabold text-lg flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
        >
          N
        </button>

        {/* Right Controls: Velocity Readout, CMD+K, Theme, GitHub */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          <div className="hidden lg:flex items-center gap-2 font-mono-tech text-[10px] px-2.5 py-1.5 border border-[var(--grid-line)] bg-[var(--surface-glass)] backdrop-blur-md text-[var(--text-secondary)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            <span>LENIS</span>
            <span className="text-[var(--text-primary)] font-semibold w-14 text-right tabular-nums">
              {Math.abs(velocity).toFixed(1)} px/s
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenPalette}
            data-cursor="CMD+K"
            className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1.5 border border-[var(--card-border)] bg-[var(--surface-glass)] backdrop-blur-md hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <Command className="w-3 h-3" />
            <span className="hidden sm:inline">CMD+K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            data-cursor={theme === 'light' ? 'DARK' : 'LIGHT'}
            aria-label="Toggle theme"
            className="p-2 border border-[var(--card-border)] bg-[var(--surface-glass)] backdrop-blur-md hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            {theme === 'light' ? (
              <Moon className="w-3.5 h-3.5" />
            ) : (
              <Sun className="w-3.5 h-3.5" />
            )}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="GITHUB"
            className="hidden sm:inline-flex items-center font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] px-3 py-1.5 bg-[var(--text-primary)] text-[var(--bg-primary)] hover:bg-[var(--accent)] hover:text-white transition-colors"
          >
            GITHUB
          </a>
        </div>
      </div>
    </header>
  );
}
