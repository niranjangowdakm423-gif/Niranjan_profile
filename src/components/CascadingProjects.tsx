import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Github, Sparkles, Star } from 'lucide-react';
import { PROJECTS, type Project } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

interface CascadingProjectsProps {
  onSelectProject: (project: Project) => void;
  onJumpToProgress?: (targetY: number) => void;
}

/**
 * Exact Lenis.dev-inspired cascading frosted-glass card stack.
 * Pinned with GSAP ScrollTrigger (zero dead scroll, guaranteed sticky)
 * while each numbered project card (01..08) glides up and cascades
 * horizontally, keeping all previous coral-pink numerals visible as tabs.
 */
export function CascadingProjects({
  onSelectProject,
  onJumpToProgress,
}: CascadingProjectsProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      const total = PROJECTS.length;

      const getStepX = () => {
        const w = window.innerWidth;
        if (w >= 1440) return 96;
        if (w >= 1180) return 82;
        if (w >= 900) return 64;
        if (w >= 640) return 44;
        return 18;
      };

      const stepX = getStepX();
      const stepY = window.innerWidth >= 768 ? 10 : 6;

      // Card 01 starts visible; Cards 02..08 start tucked cleanly below
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        if (i === 0) {
          gsap.set(card, {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            rotateZ: 0,
          });
        } else {
          gsap.set(card, {
            x: i * stepX + 40,
            y: window.innerHeight * 0.78,
            opacity: 0,
            scale: 0.94,
            rotateZ: 1.8,
          });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 3.1)}`,
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            triggerRef.current = self;
            const idx = Math.min(
              total - 1,
              Math.floor(self.progress * total * 0.999)
            );
            setActiveIndex(idx);
          },
        },
      });

      triggerRef.current = tl.scrollTrigger ?? null;

      // Glide Cards 02..08 sequentially into their cascaded horizontal stack
      for (let i = 1; i < total; i++) {
        const card = cardsRef.current[i];
        if (!card) continue;

        const startAt = (i - 1) * 0.72;

        tl.to(
          card,
          {
            x: i * stepX,
            y: i * stepY,
            opacity: 1,
            scale: 1,
            rotateZ: 0,
            duration: 0.9,
            ease: 'power2.out',
          },
          startAt
        );

        // Subtle scale recession on earlier cards for crisp depth
        for (let prev = 0; prev < i; prev++) {
          const prevCard = cardsRef.current[prev];
          if (!prevCard) continue;
          const depth = i - prev;
          tl.to(
            prevCard,
            {
              scale: Math.max(0.93, 1 - depth * 0.01),
              duration: 0.9,
              ease: 'power2.out',
            },
            startAt
          );
        }
      }
    }, stage);

    return () => ctx.revert();
  }, []);

  const jumpToCard = (index: number) => {
    const st = triggerRef.current;
    if (!st || !onJumpToProgress) return;
    const ratio = PROJECTS.length > 1 ? index / (PROJECTS.length - 1) : 0;
    const targetY = st.start + (st.end - st.start) * ratio;
    onJumpToProgress(targetY);
  };

  // Hover tilt + cursor spotlight applied to INNER card (zero conflict with GSAP!)
  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    const rx = (0.5 - py) * 6;
    const ry = (px - 0.5) * 6;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const handleTiltLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform =
      'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section id="projects" className="relative z-10">
      {/* Pinned Full-Viewport Stage */}
      <div
        ref={stageRef}
        className="h-screen w-full overflow-hidden flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-20 pb-7"
      >
        {/* Top Row: Badge Left + Giant Editorial Title Right (Lenis.dev layout) */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 max-w-[1440px] w-full mx-auto">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] px-3 py-1.5 rounded-full border border-[var(--card-border)] bg-[var(--surface-glass)] backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
              SELECTED WORK • {activeProject.num} / {PROJECTS.length}
            </span>
          </div>

          <div className="lg:text-right">
            <h2 className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-[clamp(2rem,4.6vw,4.3rem)]">
              <span className="block text-[var(--text-primary)]">
                PROJECTS BUILT
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[var(--text-primary)]/45 via-[var(--accent)] to-[var(--text-primary)]/35">
                TO SHIP HEAT
              </span>
            </h2>
          </div>
        </div>

        {/* Center Stage: Cascading Frosted-Glass Project Cards */}
        <div className="relative flex-1 w-full max-w-[1440px] mx-auto my-2 flex items-center">
          <div className="relative w-full h-[360px] sm:h-[405px] lg:h-[435px]">
            {PROJECTS.map((project, i) => {
              const isActive = i === activeIndex;
              return (
                <div
                  key={project.id}
                  ref={(el) => {
                    cardsRef.current[i] = el;
                  }}
                  style={{ zIndex: i + 1 }}
                  className="absolute top-0 left-0 w-[295px] sm:w-[365px] lg:w-[405px] h-[345px] sm:h-[395px] lg:h-[420px] will-change-transform"
                >
                  {/* Inner Tilt + Frosted-Glass Card */}
                  <div
                    onMouseMove={handleTiltMove}
                    onMouseLeave={handleTiltLeave}
                    onClick={() => {
                      if (isActive || i >= activeIndex) {
                        onSelectProject(project);
                      } else {
                        jumpToCard(i);
                      }
                    }}
                    data-cursor={isActive ? 'INSPECT' : `JUMP ${project.num}`}
                    className="lenis-card group relative w-full h-full p-6 sm:p-7 flex flex-col justify-between cursor-pointer select-none overflow-hidden transition-transform duration-200 ease-out"
                  >
                    {/* Dynamic Radial Cursor Spotlight */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background:
                          'radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 92, 138, 0.17), transparent 65%)',
                      }}
                    />

                    {/* Top Row: Giant Coral-Pink Numeral (always crisp) + Meta Badge */}
                    <div className="relative z-10 flex items-start justify-between">
                      <span
                        className="font-grotesk font-bold leading-[0.82] tracking-[-0.04em] transition-transform duration-300 group-hover:scale-[1.06]"
                        style={{
                          fontSize: 'clamp(3.6rem, 5.6vw, 5.2rem)',
                          color: 'var(--accent)',
                        }}
                      >
                        {project.num}
                      </span>

                      <div className="flex flex-col items-end gap-1.5">
                        <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 border border-[var(--card-border)] bg-[var(--bg-primary)]/60 text-[var(--text-primary)]">
                          {project.category}
                        </span>
                        <div className="flex items-center gap-2 font-mono-tech text-[10px] text-[var(--text-secondary)]">
                          <span>{project.language}</span>
                          {project.stars > 0 && (
                            <span className="inline-flex items-center gap-0.5 text-[var(--accent)]">
                              <Star className="w-3 h-3 fill-current" />
                              {project.stars}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Middle + Bottom Content: always visible on uncovered slices, cleanly occluded by cards above */}
                    <div className="relative z-10 flex-1 flex flex-col justify-between">
                      {/* Middle: Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 my-auto pt-3">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--grid-line)] bg-[var(--bg-primary)]/45 text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Bottom: Bold Uppercase Title + Actions */}
                      <div className="space-y-2.5">
                        <div>
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] mb-1">
                            {project.name} • {project.accentTag}
                          </div>
                          <h3 className="font-grotesk font-bold uppercase leading-[1.02] tracking-[-0.02em] text-lg sm:text-2xl text-[var(--text-primary)]">
                            {project.shortTitle}
                          </h3>
                        </div>

                        <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                          {project.tagline}
                        </p>

                        <div className="pt-2 border-t border-[var(--grid-line)] flex items-center justify-between">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectProject(project);
                            }}
                            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                          >
                            INSPECT ARCHITECTURE
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>

                          <div className="flex items-center gap-2">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                title="Launch Live Demo"
                                className="p-1.5 border border-[var(--card-border)] hover:bg-[var(--accent)] hover:text-white transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              title="Open GitHub Repository"
                              className="p-1.5 border border-[var(--card-border)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] transition-colors"
                            >
                              <Github className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Quick-Jump Bar */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-t border-[var(--grid-line)] pt-3.5">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            {PROJECTS.map((p, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => jumpToCard(idx)}
                  data-cursor={`JUMP ${p.num}`}
                  className={`font-mono-tech text-[11px] px-2.5 py-1 transition-all duration-300 border cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-bold scale-105'
                      : 'bg-[var(--surface-glass)] text-[var(--text-secondary)] border-[var(--grid-line)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {p.num}
                </button>
              );
            })}
          </div>

          <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] flex items-center gap-3">
            <span className="hidden sm:inline">
              CLICK ANY TAB TO JUMP • CLICK FRONT CARD TO INSPECT
            </span>
            <span className="text-[var(--accent)] font-semibold">
              {activeProject.name}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
