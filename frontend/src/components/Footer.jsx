import React, { useState } from "react";
import {
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

/**
 * VantageFooter
 * Shares design tokens with VantageNavbar / VantageHero.
 * Signature element: a small "system status" pill + live delayed-data
 * disclaimer — an authentic detail real trading platforms carry, instead
 * of a decorative sign-off.
 */

const COLUMNS = [
  {
    title: "Product",
    links: ["Dashboard", "Predictions", "Markets", "Pricing"],
  },
  {
    title: "Company",
    links: ["About us", "Careers", "Press", "Blog"],
  },
  {
    title: "Resources",
    links: ["Documentation", "API reference", "Guides", "Support"],
  },
  {
    title: "Legal",
    links: ["Privacy policy", "Terms of service", "Security", "Compliance"],
  },
];

const SOCIALS = [
  { icon: FaTwitter, label: "Twitter" },
  { icon: FaLinkedin, label: "LinkedIn" },
  { icon: FaGithub, label: "GitHub" },
  { icon: MessageCircle, label: "Discord" },
];
export default function VantageFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <footer className="vtg-footer-root">
      <style>{`
        .vtg-footer-root {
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
          border-top: 1px solid var(--border);
        }

        .vtg-footer-top {
          max-width: 1280px;
          margin: 0 auto;
          padding: 64px 20px 48px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 44px;
        }

        .vtg-footer-brand-col {
          max-width: 340px;
        }
        .vtg-footer-brand {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 14px;
        }
        .vtg-footer-brand-name {
          font-weight: 600;
          font-size: 17px;
          letter-spacing: -0.02em;
        }
        .vtg-footer-brand-name span { color: var(--accent); }
        .vtg-footer-tagline {
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-dim);
        }

        .vtg-newsletter {
          margin-top: 22px;
          display: flex;
          gap: 8px;
        }
        .vtg-newsletter-input {
          flex: 1;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 9px;
          padding: 10px 12px;
          font-size: 13.5px;
          color: var(--text);
        }
        .vtg-newsletter-input:focus {
          outline: none;
          border-color: var(--accent);
        }
        .vtg-newsletter-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--accent);
          color: #05130d;
          border: none;
          border-radius: 9px;
          width: 40px;
          flex-shrink: 0;
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .vtg-newsletter-btn:hover { transform: translateY(-1px); }
        .vtg-newsletter-confirm {
          margin-top: 22px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13.5px;
          color: var(--accent);
        }

        .vtg-footer-links {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
        }
        .vtg-footer-col-title {
          font-size: 12.5px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-dim);
          margin-bottom: 16px;
        }
        .vtg-footer-col a {
          display: block;
          font-size: 14px;
          color: var(--text);
          text-decoration: none;
          padding: 7px 0;
          transition: color 0.15s ease, transform 0.15s ease;
        }
        .vtg-footer-col a:hover {
          color: var(--accent);
          transform: translateX(2px);
        }

        .vtg-footer-social-row {
          display: flex;
          gap: 8px;
          margin-top: 24px;
        }
        .vtg-social-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 9px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text-dim);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .vtg-social-btn:hover {
          color: var(--accent);
          border-color: var(--accent);
          background: var(--surface-2);
        }

        .vtg-footer-bottom {
          border-top: 1px solid var(--border);
        }
        .vtg-footer-bottom-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 20px 20px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .vtg-copyright {
          font-size: 12.5px;
          color: var(--text-dim);
        }
        .vtg-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 12px;
          font-family: 'IBM Plex Mono', monospace;
          color: var(--text-dim);
        }
        .vtg-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-dim);
          animation: status-pulse 2.2s ease-in-out infinite;
        }
        @keyframes status-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .vtg-data-disclaimer {
          font-size: 11.5px;
          color: var(--text-dim);
          opacity: 0.75;
        }

        @media (prefers-reduced-motion: reduce) {
          .vtg-status-dot { animation: none; }
        }

        @media (min-width: 720px) {
          .vtg-footer-links { grid-template-columns: repeat(4, 1fr); }
        }
        @media (min-width: 960px) {
          .vtg-footer-top {
            grid-template-columns: 1fr 1.6fr;
            gap: 60px;
          }
        }
      `}</style>

      <div className="vtg-footer-top">
        <div className="vtg-footer-brand-col">
          <div className="vtg-footer-brand">
            <svg width="26" height="26" viewBox="0 0 30 30" fill="none" aria-hidden="true">
              <rect x="3" y="16" width="5" height="11" rx="1" fill="var(--accent)" opacity="0.55" />
              <rect x="12.5" y="10" width="5" height="17" rx="1" fill="var(--accent)" opacity="0.8" />
              <rect x="22" y="3" width="5" height="24" rx="1" fill="var(--accent)" />
            </svg>
            <span className="vtg-footer-brand-name">vant<span>age</span></span>
          </div>
          <p className="vtg-footer-tagline">
            AI-powered market forecasting for traders who'd rather act on signal than noise.
          </p>

          {!subscribed ? (
            <form className="vtg-newsletter" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="vtg-newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="vtg-newsletter-btn" aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            <div className="vtg-newsletter-confirm">
              <CheckCircle2 size={16} />
              You're on the list — watch your inbox.
            </div>
          )}

          <div className="vtg-footer-social-row">
            {SOCIALS.map(({ icon: Icon, label }) => (
              <button key={label} className="vtg-social-btn" aria-label={label}>
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        <div className="vtg-footer-links">
          {COLUMNS.map((col) => (
            <div className="vtg-footer-col" key={col.title}>
              <div className="vtg-footer-col-title">{col.title}</div>
              {col.links.map((link) => (
                <a href="#" key={link}>{link}</a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="vtg-footer-bottom">
        <div className="vtg-footer-bottom-inner">
          <span className="vtg-copyright">© {new Date().getFullYear()} Vantage Technologies, Inc.</span>
          <span className="vtg-status-pill">
            <span className="vtg-status-dot" />
            All systems operational
          </span>
          <span className="vtg-data-disclaimer">Market data delayed 15 minutes. Not investment advice.</span>
        </div>
      </div>
    </footer>
  );
}