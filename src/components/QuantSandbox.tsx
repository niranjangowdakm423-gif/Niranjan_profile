import { useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw, Sliders, TrendingUp } from 'lucide-react';

// Standard normal CDF approximation (Abramowitz & Stegun)
function normCDF(x: number): number {
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.sqrt(2);
  const t = 1 / (1 + p * ax);
  const y =
    1 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return 0.5 * (1 + sign * y);
}

function normPDF(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

function blackScholes(S: number, K: number, T: number, r: number, sigma: number) {
  const sqrtT = Math.sqrt(T);
  const d1 =
    (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * sqrtT);
  const d2 = d1 - sigma * sqrtT;

  const call = S * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2);
  const put = K * Math.exp(-r * T) * normCDF(-d2) - S * normCDF(-d1);
  const delta = normCDF(d1);
  const gamma = normPDF(d1) / (S * sigma * sqrtT);
  const vega = (S * normPDF(d1) * sqrtT) / 100;
  return { call, put, delta, gamma, vega };
}

/**
 * Interactive Black-Scholes & Monte Carlo Geometric Brownian Motion Lab
 * inspired directly by Niranjan's quant repos (Alphawise, option-pricing,
 * Black_Scholes_Model, implied_volatility).
 */
export function QuantSandbox({ theme }: { theme: 'light' | 'dark' }) {
  const [spot, setSpot] = useState(145);
  const [strike, setStrike] = useState(150);
  const [vol, setVol] = useState(0.28);
  const [expiry, setExpiry] = useState(1.0);
  const [seed, setSeed] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const r = 0.05;
  const bs = useMemo(
    () => blackScholes(spot, strike, expiry, r, vol),
    [spot, strike, expiry, vol]
  );

  // Draw live Monte Carlo GBM paths on HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Deterministic-ish seeded RNG per re-sim click
    let s = seed * 9301 + 49297;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    const randn = () => {
      const u = Math.max(1e-7, rand());
      const v = rand();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };

    const paths = 28;
    const steps = 64;
    const dt = expiry / steps;
    const allPaths: number[][] = [];
    let minVal = Math.min(spot, strike) * 0.72;
    let maxVal = Math.max(spot, strike) * 1.32;

    for (let p = 0; p < paths; p++) {
      const series = [spot];
      let cur = spot;
      for (let i = 1; i <= steps; i++) {
        const z = randn();
        cur = cur * Math.exp((r - 0.5 * vol * vol) * dt + vol * Math.sqrt(dt) * z);
        series.push(cur);
        if (cur < minVal) minVal = cur;
        if (cur > maxVal) maxVal = cur;
      }
      allPaths.push(series);
    }

    const padX = 18;
    const padY = 20;
    const mapX = (i: number) => padX + (i / steps) * (width - padX * 2);
    const mapY = (val: number) =>
      height - padY - ((val - minVal) / (maxVal - minVal || 1)) * (height - padY * 2);

    ctx.clearRect(0, 0, width, height);

    // Subtle grid lines
    ctx.strokeStyle =
      theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(11,11,13,0.07)';
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const y = padY + (g / 4) * (height - padY * 2);
      ctx.beginPath();
      ctx.moveTo(padX, y);
      ctx.lineTo(width - padX, y);
      ctx.stroke();
    }

    // Strike price dashed line
    const strikeY = mapY(strike);
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = '#ff5c8a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padX, strikeY);
    ctx.lineTo(width - padX, strikeY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#ff5c8a';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillText(`STRIKE K = $${strike}`, padX + 6, strikeY - 6);

    // Draw Monte Carlo paths
    allPaths.forEach((series, idx) => {
      const finalPrice = series[series.length - 1];
      const inTheMoney = finalPrice > strike;
      ctx.beginPath();
      series.forEach((val, i) => {
        const x = mapX(i);
        const y = mapY(val);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = inTheMoney
        ? idx % 3 === 0
          ? 'rgba(255, 92, 138, 0.72)'
          : 'rgba(255, 92, 138, 0.34)'
        : theme === 'dark'
        ? 'rgba(180, 188, 210, 0.22)'
        : 'rgba(20, 20, 30, 0.22)';
      ctx.lineWidth = idx % 3 === 0 ? 1.6 : 1.0;
      ctx.stroke();
    });

    // Mean path highlight
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const avg = allPaths.reduce((acc, s) => acc + s[i], 0) / paths;
      const x = mapX(i);
      const y = mapY(avg);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = theme === 'dark' ? '#ffffff' : '#0b0b0d';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }, [spot, strike, vol, expiry, seed, theme]);

  return (
    <section
      id="quant-lab"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
            <Sliders className="w-3.5 h-3.5" />
            INTERACTIVE QUANT SANDBOX • LIVE IN BROWSER
          </span>
          <h2 className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-[clamp(2rem,4.5vw,3.8rem)]">
            BLACK-SCHOLES &amp;{' '}
            <span className="text-[var(--accent)]">MONTE CARLO</span>
          </h2>
        </div>

        <p className="text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
          Inspired by Niranjan&apos;s <strong className="text-[var(--text-primary)]">Alphawise</strong> &amp;{' '}
          <strong className="text-[var(--text-primary)]">option-pricing</strong> repos. Drag any parameter below to
          recompute Greeks and simulate 28 stochastic Geometric Brownian Motion paths live.
        </p>
      </div>

      <div className="lenis-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Controls */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <div className="flex justify-between font-mono-tech text-xs mb-2">
                <span className="text-[var(--text-secondary)]">SPOT PRICE (S)</span>
                <span className="font-bold text-[var(--text-primary)]">${spot}</span>
              </div>
              <input
                type="range"
                min={80}
                max={220}
                step={1}
                value={spot}
                onChange={(e) => setSpot(Number(e.target.value))}
                className="studio-slider"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono-tech text-xs mb-2">
                <span className="text-[var(--text-secondary)]">STRIKE PRICE (K)</span>
                <span className="font-bold text-[var(--accent)]">${strike}</span>
              </div>
              <input
                type="range"
                min={80}
                max={220}
                step={1}
                value={strike}
                onChange={(e) => setStrike(Number(e.target.value))}
                className="studio-slider"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono-tech text-xs mb-2">
                <span className="text-[var(--text-secondary)]">IMPLIED VOLATILITY (σ)</span>
                <span className="font-bold text-[var(--text-primary)]">
                  {(vol * 100).toFixed(0)}%
                </span>
              </div>
              <input
                type="range"
                min={0.08}
                max={0.85}
                step={0.01}
                value={vol}
                onChange={(e) => setVol(Number(e.target.value))}
                className="studio-slider"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono-tech text-xs mb-2">
                <span className="text-[var(--text-secondary)]">TIME TO EXPIRY (T)</span>
                <span className="font-bold text-[var(--text-primary)]">
                  {expiry.toFixed(2)} YR
                </span>
              </div>
              <input
                type="range"
                min={0.1}
                max={3.0}
                step={0.05}
                value={expiry}
                onChange={(e) => setExpiry(Number(e.target.value))}
                className="studio-slider"
              />
            </div>
          </div>

          {/* Live Analytical Outputs */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[var(--grid-line)]">
            <div className="p-3.5 border border-[var(--card-border)] bg-[var(--bg-primary)]/45">
              <div className="font-mono-tech text-[10px] text-[var(--text-secondary)] uppercase">
                CALL PRICE
              </div>
              <div className="font-grotesk text-2xl font-bold text-[var(--accent)]">
                ${bs.call.toFixed(2)}
              </div>
            </div>
            <div className="p-3.5 border border-[var(--grid-line)] bg-[var(--bg-primary)]/45">
              <div className="font-mono-tech text-[10px] text-[var(--text-secondary)] uppercase">
                PUT PRICE
              </div>
              <div className="font-grotesk text-2xl font-bold text-[var(--text-primary)]">
                ${bs.put.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono-tech text-xs">
            <div className="p-2.5 border border-[var(--grid-line)]">
              <span className="text-[var(--text-secondary)] block text-[10px]">DELTA Δ</span>
              <span className="font-bold">{bs.delta.toFixed(3)}</span>
            </div>
            <div className="p-2.5 border border-[var(--grid-line)]">
              <span className="text-[var(--text-secondary)] block text-[10px]">GAMMA Γ</span>
              <span className="font-bold">{bs.gamma.toFixed(4)}</span>
            </div>
            <div className="p-2.5 border border-[var(--grid-line)]">
              <span className="text-[var(--text-secondary)] block text-[10px]">VEGA ν</span>
              <span className="font-bold">{bs.vega.toFixed(3)}</span>
            </div>
          </div>
        </div>

        {/* Right Monte Carlo Canvas */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              <TrendingUp className="w-3.5 h-3.5 text-[var(--accent)]" />
              28 GBM STOCHASTIC PATHS • MEAN TRAJECTORY
            </div>
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              data-cursor="SIMULATE"
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] px-3 py-1.5 border border-[var(--card-border)] hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              RE-SIMULATE
            </button>
          </div>

          <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] border border-[var(--grid-line)] bg-[var(--bg-primary)]/40 overflow-hidden">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>
      </div>
    </section>
  );
}
