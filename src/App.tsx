import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Layers,
  Terminal,
} from 'lucide-react';
import { CAPABILITIES, PROFILE, type Project } from './data/projects';
import { ChromeSculpture } from './components/ChromeSculpture';
import { CascadingProjects } from './components/CascadingProjects';
import { QuantSandbox } from './components/QuantSandbox';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { CommandPalette, type ScrollPreset } from './components/CommandPalette';
import { CustomCursor } from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

const LERP_BY_PRESET: Record<ScrollPreset, { lerp: number; duration: number }> = {
  snappy: { lerp: 0.14, duration: 0.9 },
  silky: { lerp: 0.08, duration: 1.35 },
  glide: { lerp: 0.045, duration: 1.85 },
};

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrollPreset, setScrollPreset] = useState<ScrollPreset>('silky');
  const [velocity, setVelocity] = useState(0);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const scrollProgressRef = useRef(0);
  const scrollVelocityRef = useRef(0);

  // Apply theme attribute to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Initialize Lenis buttery smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const cfg = LERP_BY_PRESET[scrollPreset];
    const lenis = new Lenis({
      lerp: cfg.lerp,
      duration: cfg.duration,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { progress: number; velocity: number }) => {
      scrollProgressRef.current = e.progress;
      scrollVelocityRef.current = e.velocity;
      setProgress(e.progress);
      setVelocity(e.velocity);
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [scrollPreset]);

  // Pause Lenis while a modal is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProject || paletteOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProject, paletteOpen]);

  const scrollToTarget = useCallback((target: string | number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleCopyGithub = () => {
    navigator.clipboard?.writeText(PROFILE.githubUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative min-h-screen">
      {/* Studio Ambient Glow + Architectural Grid */}
      <div className="studio-ambient" />
      <div className="studio-grid" />

      {/* Real-Time Three.js Reflective Chrome 3D Centerpiece */}
      <ChromeSculpture
        theme={theme}
        scrollProgressRef={scrollProgressRef}
        scrollVelocityRef={scrollVelocityRef}
      />

      {/* Custom Magnetic Studio Cursor */}
      <CustomCursor />

      {/* Floating Editorial HUD Navbar */}
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenPalette={() => setPaletteOpen(true)}
        onScrollTo={(sel) => scrollToTarget(sel)}
        velocity={velocity}
        progress={progress}
      />

      {/* ================= HERO SECTION ================= */}
      <section
        id="hero"
        className="relative z-10 min-h-screen flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-28 pb-10 max-w-[1440px] mx-auto"
      >
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3 px-3.5 py-2 border border-[var(--card-border)] bg-[var(--surface-glass)] backdrop-blur-md">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="w-7 h-7 rounded-full border border-[var(--accent)]"
            />
            <div className="font-mono-tech text-[11px] leading-tight">
              <div className="font-bold text-[var(--text-primary)]">
                @{PROFILE.handle}
              </div>
              <div className="text-[10px] text-[var(--text-secondary)]">
                {PROFILE.publicRepos} PUBLIC REPOS • OPEN FOR COLLAB
              </div>
            </div>
          </div>

          <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] hidden sm:flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>LENIS SMOOTH SCROLL • THREE.JS WEBGL • GSAP</span>
          </div>
        </div>

        {/* Center Massive Editorial Display Typography */}
        <div className="my-auto py-12 max-w-4xl">
          <div className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[var(--accent)] font-semibold mb-4">
            QUANT • AI SECURITY • REAL-TIME SYSTEMS
          </div>

          <h1 className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-[clamp(3.2rem,9.5vw,8.4rem)]">
            <span className="block">NIRANJAN</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[var(--text-primary)] via-[var(--accent)] to-[var(--text-primary)]/45">
              GOWDA
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            Building institutional quantitative finance engines, cryptographic AI
            agent firewalls, Apache Kafka EV telemetry pipelines, and NASA Martian
            navigation platforms.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToTarget('#projects')}
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.16em] px-6 py-4 bg-[var(--accent)] text-white hover:scale-[1.03] active:scale-[0.99] transition-transform cursor-pointer shadow-lg"
            >
              EXPLORE 7 PROJECTS
              <ArrowDown className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToTarget('#quant-lab')}
              data-cursor="PLAY"
              className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] px-6 py-4 border border-[var(--card-border)] bg-[var(--surface-glass)] backdrop-blur-md hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              TRY QUANT SANDBOX
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="GITHUB"
              className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] px-5 py-4 border border-[var(--grid-line)] bg-[var(--surface-glass)] backdrop-blur-md hover:border-[var(--text-primary)] transition-colors"
            >
              <Github className="w-4 h-4" />
              GITHUB
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Scroll Cue + Role Ticker */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--grid-line)] pt-5">
          <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
            {PROFILE.roles.slice(0, 4).map((role) => (
              <span key={role} className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[var(--accent)]" />
                {role}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToTarget('#projects')}
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] cursor-pointer"
          >
            SCROLL TO CASCADE
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </section>

      {/* ================= SIGNATURE LENIS CASCADING PROJECT CARDS ================= */}
      <CascadingProjects
        onSelectProject={(proj) => setSelectedProject(proj)}
        onJumpToProgress={(targetY) => scrollToTarget(targetY)}
      />

      {/* ================= INTERACTIVE QUANT SANDBOX ================= */}
      <QuantSandbox theme={theme} />

      {/* ================= CAPABILITIES MATRIX ================= */}
      <section
        id="capabilities"
        className="relative z-10 py-20 sm:py-28 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
              <Layers className="w-3.5 h-3.5" />
              ENGINEERING DOMAINS
            </span>
            <h2 className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-[clamp(2rem,4.5vw,3.6rem)]">
              SYSTEMS ARCHITECTURE
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-[var(--text-secondary)] uppercase tracking-[0.14em]">
            PYTHON • TYPESCRIPT • KAFKA • QUANT • AI
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
              className="lenis-card group relative p-6 flex flex-col justify-between min-h-[240px] overflow-hidden"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 92, 138, 0.16), transparent 65%)',
                }}
              />
              <div className="relative z-10 flex items-center justify-between mb-6">
                <span className="font-grotesk font-bold text-3xl text-[var(--accent)]">
                  {cap.index}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 border border-[var(--grid-line)] text-[var(--text-secondary)]">
                  {cap.metrics}
                </span>
              </div>
              <div className="relative z-10">
                <h3 className="font-grotesk font-bold uppercase text-lg mb-2">
                  {cap.title}
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= KINETIC MARQUEE & FOOTER ================= */}
      <footer className="relative z-10 border-t border-[var(--grid-line)] pt-16 pb-12 overflow-hidden">
        <div className="overflow-hidden py-4 border-y border-[var(--grid-line)] mb-12">
          <div className="animate-marquee font-display font-extrabold uppercase text-[clamp(2.5rem,6vw,5.2rem)] tracking-[-0.03em] leading-none">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10 pr-10">
                <span>LET&apos;S BUILD SOMETHING UNREAL</span>
                <span className="text-[var(--accent)]">•</span>
                <span>QUANT • AI AGENTS • TELEMETRY</span>
                <span className="text-[var(--accent)]">•</span>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display font-extrabold text-xl uppercase">
              NIRANJAN GOWDA
            </div>
            <div className="font-mono-tech text-xs text-[var(--text-secondary)] mt-1">
              CRAFTED WITH LENIS • GSAP SCROLLTRIGGER • THREE.JS WEBGL
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="GITHUB"
              className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 bg-[var(--text-primary)] text-[var(--bg-primary)] hover:bg-[var(--accent)] hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              GITHUB PROFILE
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyGithub}
              data-cursor="COPY"
              className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 border border-[var(--card-border)] bg-[var(--surface-glass)] backdrop-blur-md hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[var(--accent)]" />
                  COPIED URL
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  COPY GITHUB LINK
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* Project Deep-Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Command Palette (CMD+K) */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        scrollPreset={scrollPreset}
        onChangeScrollPreset={setScrollPreset}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onScrollTo={(sel) => scrollToTarget(sel)}
      />
    </div>
  );
}

export default App;
