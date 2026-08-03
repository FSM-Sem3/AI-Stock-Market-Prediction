import React, { useEffect, useRef, useState } from "react";
import { Target, Eye, Zap, Sparkles } from "lucide-react";

/**
 * VantageAbout
 * Full About Us page sharing the Vantage design tokens.
 * Layout: intro -> mission -> lstats -> timeline (a real chronology, so
 * numbered markers are earned here) -> values -> team -> CTA.
 */

const STATS = [
  { value: "2019", label: "Founded" },
  { value: "94.2%", label: "Model accuracy" },
  { value: "3,400+", label: "Assets covered" },
  { value: "180K", label: "Active traders" },
];

const TIMELINE = [
  { year: "2019", title: "Vantage is founded", copy: "Three quants left a hedge fund to put institutional-grade forecasting in reach of everyday traders." },
  { year: "2021", title: "First public model launch", copy: "Our v1 prediction engine goes live, covering US equities with a 30-minute forecast window." },
  { year: "2023", title: "Real-time signal engine", copy: "Latency drops from minutes to seconds; crypto and forex markets are added to coverage." },
  { year: "2026", title: "180,000 traders strong", copy: "Vantage becomes the forecasting layer for a global community across 40+ countries." },
];

const VALUES = [
  { icon: Target, title: "Accuracy over hype", copy: "We publish our model's real hit-rate, including the losses. No cherry-picked backtests." },
  { icon: Eye, title: "Radical transparency", copy: "Every prediction ships with its confidence score and the signals that produced it." },
  { icon: Zap, title: "Built for speed", copy: "Markets move in milliseconds. Our infrastructure is engineered to keep pace with them." },
];

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShown(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ children, className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <div ref={ref} className={"vtg-reveal" + (shown ? " shown" : "") + " " + className}>
      {children}
    </div>
  );
}

export default function VantageAbout() {
  return (
    <main className="vtg-about-root">
      <style>{`
        .vtg-about-root {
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
        }

        .vtg-section {
          max-width: 1120px;
          margin: 0 auto;
          padding: 72px 20px;
        }

        .vtg-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .vtg-reveal.shown {
          opacity: 1;
          transform: translateY(0);
        }
        @media (prefers-reduced-motion: reduce) {
          .vtg-reveal { transition: none; opacity: 1; transform: none; }
        }

        /* Intro */
        .vtg-about-intro {
          text-align: center;
          padding-top: 96px;
          padding-bottom: 56px;
          position: relative;
        }
        .vtg-about-eyebrow {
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
        }
        .vtg-about-title {
          margin-top: 22px;
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.1;
          max-width: 720px;
          margin-left: auto;
          margin-right: auto;
        }
        .vtg-about-title .accent-word { color: var(--accent); }
        .vtg-about-sub {
          margin: 20px auto 0;
          max-width: 560px;
          font-size: 16px;
          line-height: 1.65;
          color: var(--text-dim);
        }

        /* Stats */
        .vtg-stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 40px 0;
        }
        .vtg-stat-block { text-align: center; }
        .vtg-stat-value {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 28px;
          font-weight: 600;
          color: var(--accent);
        }
        .vtg-stat-label {
          margin-top: 6px;
          font-size: 12.5px;
          color: var(--text-dim);
        }

        /* Mission */
        .vtg-mission {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
        }
        .vtg-mission-label {
          font-size: 12.5px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-dim);
        }
        .vtg-mission-text {
          margin-top: 14px;
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.4;
        }
        .vtg-mission-text .accent-word { color: var(--accent); }

        /* Timeline */
        .vtg-timeline {
          position: relative;
          padding-left: 28px;
          border-left: 1px solid var(--border);
        }
        .vtg-timeline-item {
          position: relative;
          padding: 0 0 40px 24px;
        }
        .vtg-timeline-item:last-child { padding-bottom: 0; }
        .vtg-timeline-dot {
          position: absolute;
          left: -33px;
          top: 4px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--bg);
          border: 2px solid var(--accent);
        }
        .vtg-timeline-year {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          color: var(--accent);
          font-weight: 600;
        }
        .vtg-timeline-title {
          margin-top: 6px;
          font-size: 18px;
          font-weight: 600;
        }
        .vtg-timeline-copy {
          margin-top: 8px;
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--text-dim);
          max-width: 520px;
        }

        /* Values */
        .vtg-values-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        .vtg-value-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 26px;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .vtg-value-card:hover {
          border-color: var(--accent);
          transform: translateY(-3px);
        }
        .vtg-value-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: var(--accent-dim);
          color: var(--accent);
          margin-bottom: 16px;
        }
        .vtg-value-title { font-size: 16.5px; font-weight: 600; }
        .vtg-value-copy {
          margin-top: 8px;
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-dim);
        }

        /* Team */
        .vtg-team-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        .vtg-team-card {
          text-align: center;
          padding: 20px 12px;
          border-radius: 14px;
          transition: background 0.2s ease;
        }
        .vtg-team-card:hover { background: var(--surface); }
        .vtg-avatar {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--surface-2), var(--surface));
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
          font-family: 'IBM Plex Mono', monospace;
          font-weight: 600;
          color: var(--accent);
          font-size: 15px;
        }
        .vtg-team-name { font-size: 14.5px; font-weight: 600; }
        .vtg-team-role { font-size: 12.5px; color: var(--text-dim); margin-top: 3px; }

        /* CTA */
        .vtg-about-cta {
          text-align: center;
          background: linear-gradient(180deg, var(--surface) 0%, var(--surface-2) 100%);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 56px 24px;
        }
        .vtg-about-cta h3 {
          font-size: clamp(22px, 3vw, 28px);
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .vtg-about-cta p {
          margin-top: 10px;
          color: var(--text-dim);
          font-size: 14.5px;
        }
        .vtg-cta-btn {
          margin-top: 22px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--accent);
          color: #05130d;
          font-weight: 600;
          font-size: 14.5px;
          padding: 13px 24px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .vtg-cta-btn:hover { transform: translateY(-2px); }

        @media (min-width: 720px) {
          .vtg-stats-grid { grid-template-columns: repeat(4, 1fr); }
          .vtg-mission { grid-template-columns: 220px 1fr; }
          .vtg-values-grid { grid-template-columns: repeat(3, 1fr); }
          .vtg-team-grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>

      <section className="vtg-about-intro">
        <Reveal>
          <span className="vtg-about-eyebrow">
            <Sparkles size={13} />
            About Vantage
          </span>
          <h1 className="vtg-about-title">
            We're building the <span className="accent-word">forecasting layer</span> for the world's markets.
          </h1>
          <p className="vtg-about-sub">
            Vantage turns raw market noise into confident, explainable predictions — so traders
            spend less time guessing and more time acting.
          </p>
        </Reveal>
      </section>

      <section className="vtg-section" style={{ paddingTop: 0 }}>
        <Reveal>
          <div className="vtg-stats-grid">
            {STATS.map((s) => (
              <div className="vtg-stat-block" key={s.label}>
                <div className="vtg-stat-value">{s.value}</div>
                <div className="vtg-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
      <section className="vtg-section">
        <Reveal>
          <div className="vtg-mission-label" style={{ marginBottom: 20 }}>What we stand for</div>
          <div className="vtg-values-grid">
            {VALUES.map(({ icon: Icon, title, copy }) => (
              <div className="vtg-value-card" key={title}>
                <div className="vtg-value-icon"><Icon size={19} /></div>
                <div className="vtg-value-title">{title}</div>
                <p className="vtg-value-copy">{copy}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
      <section className="vtg-section">
        <Reveal>
          <div className="vtg-about-cta">
            <h3>See what Vantage predicts for your watchlist.</h3>
            <p>Free to start. No credit card required.</p>
            <button className="vtg-cta-btn">Create free account</button>
          </div>
        </Reveal>
      </section>
    </main>
  );
}