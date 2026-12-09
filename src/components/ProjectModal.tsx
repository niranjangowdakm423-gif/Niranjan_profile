import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Star, X } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-md"
      onClick={onClose}
      data-lenis-prevent
    >
      <div
        className="lenis-card relative w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 border border-[var(--grid-line)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-5 mb-6 pr-10">
          <span
            className="font-grotesk font-bold leading-[0.85] text-5xl sm:text-6xl"
            style={{ color: 'var(--accent)' }}
          >
            {project.num}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] px-2 py-0.5 bg-[var(--accent)] text-white">
                {project.category}
              </span>
              {project.event && (
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  {project.event}
                </span>
              )}
              {project.stars > 0 && (
                <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--accent)]">
                  <Star className="w-3 h-3 fill-current" />
                  {project.stars}
                </span>
              )}
            </div>
            <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl tracking-[-0.02em]">
              {project.name}
            </h3>
            <p className="font-mono-tech text-xs text-[var(--text-secondary)] mt-0.5">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Overview */}
        <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-primary)]/90 mb-6">
          {project.description}
        </p>

        {/* Highlights */}
        <div className="mb-6">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
            ENGINEERING HIGHLIGHTS
          </div>
          <ul className="space-y-2.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack */}
        <div className="mb-8">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2.5">
            TECH STACK
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-tech text-xs px-3 py-1 border border-[var(--card-border)] bg-[var(--bg-primary)]/50"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-[var(--grid-line)]">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 bg-[var(--text-primary)] text-[var(--bg-primary)] hover:bg-[var(--accent)] hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" />
            VIEW REPOSITORY
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              LAUNCH LIVE DEMO
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
