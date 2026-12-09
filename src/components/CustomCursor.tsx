import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor]'
      );
      setLabel(target?.dataset.cursor || null);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
    };
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[100] pointer-events-none w-2 h-2 rounded-full bg-[var(--accent)] hidden md:block"
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[100] pointer-events-none hidden md:flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ${
          label
            ? 'px-3 h-7 rounded-full bg-[var(--accent)] text-white border border-[var(--accent)] shadow-lg'
            : 'w-9 h-9 rounded-full border border-[var(--accent)]/60 bg-transparent'
        }`}
      >
        {label && (
          <span className="font-mono-tech text-[10px] font-bold tracking-[0.14em] whitespace-nowrap">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
