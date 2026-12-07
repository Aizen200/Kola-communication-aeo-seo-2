import React from 'react';
import Arrow from './Arrow';

const auditHighlights = [
  { no: '01', title: 'AI Crawler Access', detail: 'GPTBot, ClaudeBot & PerplexityBot' },
  { no: '02', title: 'Structured Schema', detail: 'FAQPage, Organization & Service' },
  { no: '03', title: 'llms.txt Readiness', detail: 'Root AI summary & key pages' },
];

const stats = [
  { value: '199+', label: 'Brands scaled' },
  { value: '0–100', label: 'AEO score' },
  { value: 'PDF', label: 'Instant report' },
];

// From the kolacommunications.com homepage: "...digital experiences that get you found and get you chosen."
export default function ClosingBanner() {
  return (
    <section aria-label="Get found. Get chosen." className="section dot-grid bg-ink text-paper">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <span className="label text-paper/50">Free website audit</span>
          <p data-reveal className="display text-[52px] sm:text-[72px] lg:text-[92px]">
            Get found.
            <br />
            <span className="text-orange">Get chosen.</span>
          </p>
          <p data-reveal style={{ '--d': '80ms' } as React.CSSProperties} className="mt-6 max-w-[500px] text-[17px] leading-relaxed text-paper/70">
            See how Google and AI answer engines like ChatGPT, Perplexity, and Gemini read your website—and get a clear breakdown of what to fix first.
          </p>
          <div data-reveal style={{ '--d': '140ms' } as React.CSSProperties} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#audit" className="btn-light">
              Run website audit <Arrow />
            </a>
            <a href="#contact" className="btn border border-paper/25 text-paper hover:border-orange hover:text-orange">
              Book a strategy call
            </a>
          </div>
        </div>

        <div data-reveal style={{ '--d': '160ms' } as React.CSSProperties} className="rounded-2xl border border-paper/15 bg-paper/[0.04] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 border-b border-paper/15 pb-4">
            <span className="kicker text-[11px] text-paper/60">What you get in 15 seconds</span>
            <span className="rounded-full bg-orange px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink">
              Free &middot; No signup
            </span>
          </div>

          <ul className="mt-5 space-y-4">
            {auditHighlights.map((item) => (
              <li key={item.no} className="flex items-start gap-4 border-b border-paper/10 pb-4 last:border-b-0 last:pb-0">
                <span className="display mt-0.5 text-[14px] tracking-normal text-orange">{item.no}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[16px] font-bold tracking-[-0.015em] text-paper">{item.title}</div>
                  <div className="mt-0.5 text-[13px] text-paper/60">{item.detail}</div>
                </div>
                <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange" />
              </li>
            ))}
          </ul>

          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-paper/15 pt-5">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="display text-[24px] text-paper sm:text-[28px]">{s.value}</div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-paper/55">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
