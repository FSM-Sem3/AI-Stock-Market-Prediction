import React, { useEffect, useRef, useState } from "react";
import { TrendingUp, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

/**
 * VantageHero
 * Companion hero section for VantageNavbar — shares the same design tokens
 * (--bg, --surface, --accent, etc.) so drop both under one page and they
 * read as a single system.
 *
 * Signature element: a self-drawing line chart where the solid segment is
 * "actual" price and the dashed segment is the model's predicted path —
 * this is the one visual idea the whole page is built to deliver, so the
 * hero literally shows the product doing its job instead of an abstract
 * gradient hero.
 */

const STATS = [
  { label: "Prediction accuracy", value: "94.2%" },
  { label: "Assets tracked", value: "3,400+" },
  { label: "Signals / day", value: "12,000" },
];

export default function VantageHero() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section className={"vtg-hero-root" + (visible ? " visible" : "")} ref={sectionRef}>
      <style>{`
        .vtg-hero-root {
          --bg: #0a0d12;
          --surface: #12151d;
          --surface-2: #171b25;
          --border: #232838;
          --text: #e7eaf0;
          --text-dim: #7c8598;
          --accent: #38d99e;
          --accent-dim: #38d99e33;
          --down: #ff6b6b;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: var(--bg);
          color: var(--text);
          position: relative;
          overflow: hidden;
          padding: 88px 20px 96px;
        }

        /* ambient background: faint grid + radial glow, matches terminal feel */
        .vtg-hero-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image:
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px);
          background-size: 56px 56px;
          -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 0%, #000 30%, transparent 75%);
          mask-image: radial-gradient(ellipse 70% 60% at 50% 0%, #000 30%, transparent 75%);
          opacity: 0.5;
        }
        .vtg-hero-glow {
          position: absolute;
          top: -180px;
          right: -120px;
          width: 560px;
          height: 560px;
          background: radial-gradient(circle, var(--accent-dim) 0%, transparent 70%);
          filter: blur(10px);
          pointer-events: none;
          animation: glow-pulse 7s ease-in-out infinite;
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.08); }
        }

        .vtg-hero-inner {
          position: relative;
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 56px;
          align-items: center;
        }

        .vtg-hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: var(--surface);
          font-size: 12.5px;
          font-weight: 600;
          color: var(--accent);
          letter-spacing: 0.02em;
        }

        .vtg-hero-title {
          margin-top: 22px;
          font-size: clamp(34px, 5.2vw, 58px);
          line-height: 1.08;
          font-weight: 700;
          letter-spacing: -0.03em;
          max-width: 640px;
        }
        .vtg-hero-title .accent-word {
          color: var(--accent);
        }

        .vtg-hero-sub {
          margin-top: 20px;
          font-size: 16.5px;
          line-height: 1.65;
          color: var(--text-dim);
          max-width: 480px;
        }

        .vtg-hero-actions {
          margin-top: 32px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
        }
        .vtg-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--accent);
          color: #05130d;
          font-weight: 600;
          font-size: 14.5px;
          padding: 13px 22px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .vtg-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px -8px var(--accent-dim);
        }
        .vtg-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: var(--text);
          font-weight: 600;
          font-size: 14.5px;
          padding: 13px 20px;
          border-radius: 10px;
          border: 1px solid var(--border);
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .vtg-btn-secondary:hover {
          background: var(--surface-2);
          border-color: #2e364a;
        }

        .vtg-hero-stats {
          margin-top: 44px;
          display: flex;
          flex-wrap: wrap;
          gap: 28px;
        }
        .vtg-stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .vtg-stat-value {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 22px;
          font-weight: 600;
          color: var(--text);
        }
        .vtg-stat-label {
          font-size: 12px;
          color: var(--text-dim);
        }

        /* Chart card */
        .vtg-chart-card {
          position: relative;
          background: linear-gradient(180deg, var(--surface) 0%, var(--surface-2) 100%);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 24px 20px 20px;
          box-shadow: 0 30px 60px -30px rgba(0,0,0,0.7);
        }
        .vtg-chart-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }
        .vtg-chart-symbol {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          font-weight: 600;
        }
        .vtg-chart-price {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          color: var(--accent);
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .vtg-chart-badge {
          position: absolute;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--bg);
          border: 1px solid var(--accent);
          color: var(--accent);
          font-size: 11.5px;
          font-weight: 600;
          padding: 6px 10px;
          border-radius: 999px;
          animation: float-badge 3.4s ease-in-out infinite;
        }
        @keyframes float-badge {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        .vtg-chart-legend {
          display: flex;
          gap: 16px;
          margin-top: 12px;
          font-size: 11.5px;
          color: var(--text-dim);
        }
        .vtg-legend-dot {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .vtg-legend-swatch {
          width: 12px;
          height: 2px;
          background: var(--accent);
          display: inline-block;
        }
        .vtg-legend-swatch.dashed {
          background: repeating-linear-gradient(90deg, var(--accent) 0 4px, transparent 4px 7px);
        }

        .chart-path-actual {
          stroke-dasharray: 500;
          stroke-dashoffset: 500;
          animation: draw-line 1.8s ease forwards 0.3s;
        }
        .chart-path-predicted {
          stroke-dasharray: 6 6;
          opacity: 0;
          animation: fade-in 0.8s ease forwards 1.9s;
        }
        .chart-fill {
          opacity: 0;
          animation: fade-in 1s ease forwards 1.4s;
        }
        @keyframes draw-line {
          to { stroke-dashoffset: 0; }
        }
        @keyframes fade-in {
          to { opacity: 1; }
        }

        /* entrance stagger */
        .fx {
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .vtg-hero-root.visible .fx {
          opacity: 1;
          transform: translateY(0);
        }
        .fx-d1 { transition-delay: 0.05s; }
        .fx-d2 { transition-delay: 0.15s; }
        .fx-d3 { transition-delay: 0.25s; }
        .fx-d4 { transition-delay: 0.35s; }
        .fx-d5 { transition-delay: 0.45s; }

        @media (prefers-reduced-motion: reduce) {
          .fx, .vtg-hero-root.visible .fx { transition: none; opacity: 1; transform: none; }
          .vtg-hero-glow, .vtg-chart-badge { animation: none; }
          .chart-path-actual, .chart-path-predicted, .chart-fill { animation: none; opacity: 1; stroke-dashoffset: 0; }
        }

        @media (min-width: 960px) {
          .vtg-hero-inner {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }
        }
      `}</style>

      <div className="vtg-hero-bg" aria-hidden="true" />
      <div className="vtg-hero-glow" aria-hidden="true" />

      <div className="vtg-hero-inner">
        <div>
          <span className="fx fx-d1 vtg-hero-eyebrow">
            <Sparkles size={13} />
            AI-powered market forecasting
          </span>

          <h1 className="fx fx-d2 vtg-hero-title">
            Know where the market is <span className="accent-word">heading</span>, before it gets there.
          </h1>

          <p className="fx fx-d3 vtg-hero-sub">
            Vantage models price action across thousands of assets in real time, surfacing
            high-confidence predictions so you can act on signal instead of noise.
          </p>

          <div className="fx fx-d4 vtg-hero-actions">
            <button className="vtg-btn-primary">
              Start predicting <ArrowRight size={16} />
            </button>
            <button className="vtg-btn-secondary">
              <ShieldCheck size={16} />
              View methodology
            </button>
          </div>

          <div className="fx fx-d5 vtg-hero-stats">
            {STATS.map((s) => (
              <div className="vtg-stat" key={s.label}>
                <span className="vtg-stat-value">{s.value}</span>
                <span className="vtg-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="fx fx-d3" style={{ position: "relative" }}>
          <div className="vtg-chart-card">
            <div className="vtg-chart-head">
              <span className="vtg-chart-symbol">NVDA · 1D</span>
              <span className="vtg-chart-price">
                <TrendingUp size={14} />
                +3.87%
              </span>
            </div>

            <svg viewBox="0 0 400 180" width="100%" height="180" preserveAspectRatio="none">
              <defs>
                <linearGradient id="vtgFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38d99e" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#38d99e" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* faint horizontal gridlines */}
              {[36, 72, 108, 144].map((y) => (
                <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#232838" strokeWidth="1" />
              ))}

              {/* actual price fill + line */}
              <path
                className="chart-fill"
                d="M0,120 L30,110 L60,125 L90,95 L120,100 L150,70 L180,80 L210,55 L240,60 L260,45 L260,180 L0,180 Z"
                fill="url(#vtgFill)"
              />
              <path
                className="chart-path-actual"
                d="M0,120 L30,110 L60,125 L90,95 L120,100 L150,70 L180,80 L210,55 L240,60 L260,45"
                fill="none"
                stroke="#38d99e"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* predicted continuation */}
              <path
                className="chart-path-predicted"
                d="M260,45 L290,50 L320,28 L350,34 L380,12"
                fill="none"
                stroke="#38d99e"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle cx="260" cy="45" r="4" fill="#38d99e" />
              <circle cx="380" cy="12" r="4" fill="#0a0d12" stroke="#38d99e" strokeWidth="2" />
            </svg>

            <span className="vtg-chart-badge" style={{ top: 10, right: 30 }}>
              <Sparkles size={12} />
              94% confidence
            </span>

            <div className="vtg-chart-legend">
              <span className="vtg-legend-dot">
                <span className="vtg-legend-swatch" /> Actual
              </span>
              <span className="vtg-legend-dot">
                <span className="vtg-legend-swatch dashed" /> Predicted
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}