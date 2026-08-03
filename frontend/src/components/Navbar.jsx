import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Search, Bell, ChevronDown, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";    
import Home from './Home';
import About from './About_Us';
import Footer from './Footer';
/**
 * VantageNavbar
 * A responsive navigation bar for a stock-market prediction product.
 * Signature element: a live-style ticker rail woven into the nav itself,
 * turning the "market data" content into the navigation's texture rather
 * than a decorative afterthought.
 */

const TICKERS = [
  { symbol: "AAPL", change: 1.24 },
  { symbol: "TSLA", change: -2.31 },
  { symbol: "NVDA", change: 3.87 },
  { symbol: "BTC", change: -0.56 },
  { symbol: "SPX", change: 0.42 },
  { symbol: "ETH", change: 1.98 },
  { symbol: "AMZN", change: -0.18 },
  { symbol: "MSFT", change: 0.71 },
];

const NAV_ITEMS = [
  { label: "Dashboard", href: "#dashboard" },
  { label: "Predictions", href: "#predictions" },
  { label: "Markets", href: "#markets" },
  { label: "Insights", href: "#insights" },
];

function LogoMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <rect x="3" y="16" width="5" height="11" rx="1" fill="var(--accent)" opacity="0.55" />
      <rect x="12.5" y="10" width="5" height="17" rx="1" fill="var(--accent)" opacity="0.8" />
      <rect x="22" y="3" width="5" height="24" rx="1" fill="var(--accent)" />
    </svg>
  );
}

function TickerStrip({ compact = false }) {
  const items = [...TICKERS, ...TICKERS];
  return (
    <div className={"ticker-viewport" + (compact ? " ticker-compact" : "")}>
      <div className="ticker-track">
        {items.map((t, i) => {
          const up = t.change >= 0;
          return (
            <span className="ticker-item" key={i}>
              <span className="ticker-symbol">{t.symbol}</span>
              <span className={"ticker-change " + (up ? "ticker-up" : "ticker-down")}>
                {up ? <ArrowUpRight size={12} strokeWidth={2.5} /> : <ArrowDownRight size={12} strokeWidth={2.5} />}
                {Math.abs(t.change).toFixed(2)}%
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function VantageNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <motion.nav
  initial={{ y: -80, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.6 }}
>
    <div className="vtg-root">
      <style>{`
        .vtg-root {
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
          min-height: 100vh;
          color: var(--text);
        }
        .vtg-mono {
          font-family: 'IBM Plex Mono', 'JetBrains Mono', monospace;
        }
        .vtg-nav {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(10, 13, 18, 0.82);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border);
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .vtg-nav.scrolled {
          box-shadow: 0 8px 24px -12px rgba(0,0,0,0.6);
        }
        .vtg-main-row {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 20px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .vtg-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          flex-shrink: 0;
        }
        .vtg-brand-name {
          font-weight: 600;
          font-size: 17px;
          letter-spacing: -0.02em;
          color: var(--text);
        }
        .vtg-brand-name span {
          color: var(--accent);
        }
        .vtg-links {
          display: none;
          align-items: center;
          gap: 4px;
        }
        .vtg-link {
          position: relative;
          padding: 8px 14px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-dim);
          text-decoration: none;
          border-radius: 8px;
          transition: color 0.2s ease, background 0.2s ease;
          cursor: pointer;
          background: none;
          border: none;
        }
        .vtg-link:hover {
          color: var(--text);
          background: var(--surface-2);
        }
        .vtg-link.active {
          color: var(--text);
        }
        .vtg-link.active::after {
          content: "";
          position: absolute;
          left: 14px;
          right: 14px;
          bottom: 2px;
          height: 2px;
          border-radius: 2px;
          background: var(--accent);
        }
        .vtg-right {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }
        .vtg-icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 9px;
          background: transparent;
          border: 1px solid transparent;
          color: var(--text-dim);
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }
        .vtg-icon-btn:hover {
          color: var(--text);
          background: var(--surface-2);
          border-color: var(--border);
        }
        .vtg-dot {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 2px var(--bg);
        }
        .vtg-search-wrap {
          display: flex;
          align-items: center;
        }
        .vtg-search-input {
          width: 0;
          opacity: 0;
          padding: 0;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text);
          border-radius: 9px;
          font-size: 13px;
          height: 38px;
          transition: width 0.25s ease, opacity 0.2s ease, padding 0.25s ease;
          margin-right: 6px;
        }
        .vtg-search-input.open {
          width: 190px;
          opacity: 1;
          padding: 0 12px;
        }
        .vtg-search-input:focus {
          outline: none;
          border-color: var(--accent);
        }
        .vtg-cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--accent);
          color: #05130d;
          font-weight: 600;
          font-size: 13.5px;
          padding: 9px 16px;
          border-radius: 9px;
          border: none;
          cursor: pointer;
          margin-left: 4px;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          white-space: nowrap;
        }
        .vtg-cta:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px -4px var(--accent-dim);
        }
        .vtg-burger {
          display: inline-flex;
        }

        /* Ticker rail — the signature element */
        .vtg-ticker-row {
          border-bottom: 1px solid var(--border);
          background: var(--surface);
          overflow: hidden;
        }
        .ticker-viewport {
          max-width: 1280px;
          margin: 0 auto;
          padding: 6px 0;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 40px, #000 calc(100% - 40px), transparent 100%);
          mask-image: linear-gradient(90deg, transparent 0, #000 40px, #000 calc(100% - 40px), transparent 100%);
        }
        .ticker-track {
          display: flex;
          width: max-content;
          animation: ticker-scroll 26s linear infinite;
        }
        .ticker-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 0 18px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          white-space: nowrap;
          border-right: 1px solid var(--border);
        }
        .ticker-symbol {
          color: var(--text-dim);
          letter-spacing: 0.03em;
        }
        .ticker-change {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          font-weight: 600;
        }
        .ticker-up { color: var(--accent); }
        .ticker-down { color: var(--down); }

        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ticker-track { animation: none; }
        }

        /* Mobile drawer */
        .vtg-overlay {
          position: fixed;
          inset: 0;
          top: 64px;
          background: var(--bg);
          z-index: 40;
          display: flex;
          flex-direction: column;
          padding: 20px;
          transform: translateX(100%);
          transition: transform 0.28s ease;
          overflow-y: auto;
        }
        .vtg-overlay.open {
          transform: translateX(0);
        }
        .vtg-mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 4px;
          font-size: 20px;
          font-weight: 600;
          color: var(--text);
          text-decoration: none;
          border-bottom: 1px solid var(--border);
        }
        .vtg-mobile-link.active {
          color: var(--accent);
        }
        .vtg-mobile-cta {
          margin-top: 24px;
          width: 100%;
          background: var(--accent);
          color: #05130d;
          font-weight: 600;
          font-size: 15px;
          padding: 14px;
          border-radius: 10px;
          border: none;
        }
        .vtg-mobile-search {
          width: 100%;
          margin-top: 20px;
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text);
          font-size: 14px;
        }
        .vtg-mobile-ticker-label {
          margin-top: 28px;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-dim);
        }

        @media (min-width: 900px) {
          .vtg-links { display: flex; }
          .vtg-burger { display: none; }
          .vtg-overlay { display: none; }
        }
      `}</style>

      <nav className={"vtg-nav" + (scrolled ? " scrolled" : "")}>
        <div className="vtg-main-row">
          <a href="#top" className="vtg-brand">
            <LogoMark />
            <span className="vtg-brand-name">vant<span>age</span></span>
          </a>

          <div className="vtg-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={"vtg-link" + (activeItem === item.label ? " active" : "")}
                onClick={(e) => { e.preventDefault(); setActiveItem(item.label); }}
              >
                {item.label}
              </a>
            ))}
            <button className="vtg-link" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              More <ChevronDown size={14} />
            </button>
          </div>

          <div className="vtg-right">
            <div className="vtg-search-wrap">
              <input
                ref={searchRef}
                type="text"
                placeholder="Search ticker..."
                className={"vtg-search-input" + (searchOpen ? " open" : "")}
                onBlur={() => setSearchOpen(false)}
              />
              <button className="vtg-icon-btn" onClick={() => setSearchOpen((v) => !v)} aria-label="Search">
                <Search size={17} />
              </button>
            </div>
            <button className="vtg-icon-btn" aria-label="Notifications">
              <Bell size={17} />
              <span className="vtg-dot" />
            </button>
            <button className="vtg-cta">
              Get Signals
            </button>
            <button
              className="vtg-icon-btn vtg-burger"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <div className="vtg-ticker-row">
          <TickerStrip />
        </div>
      </nav>

      <div className={"vtg-overlay" + (mobileOpen ? " open" : "")}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={"vtg-mobile-link" + (activeItem === item.label ? " active" : "")}
            onClick={(e) => { e.preventDefault(); setActiveItem(item.label); setMobileOpen(false); }}
          >
            {item.label}
          </a>
        ))}
        <input type="text" placeholder="Search ticker or company..." className="vtg-mobile-search" />
        <button className="vtg-mobile-cta">Get Signals</button>
        <div className="vtg-mobile-ticker-label">Live snapshot</div>
        <div style={{ marginTop: 10 }}>
          <TickerStrip compact />
        </div>
      </div>

      {/* Page placeholder content to demonstrate scroll + sticky behavior
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 20px" }}>
        <h1 style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 12 }}>
          Vantage Point
        </h1>
        <p style={{ color: "var(--text-dim)", fontSize: 15, lineHeight: 1.6, maxWidth: 520 }}>
          Scroll to see the nav pick up its shadow, and resize the window below ~900px to see the
          mobile drawer with an inline live-ticker snapshot.
        </p> */}
      {/* </div> */}
      <Home />
      <About/>
      <Footer/>
      </div>
    </motion.nav>
  );
}