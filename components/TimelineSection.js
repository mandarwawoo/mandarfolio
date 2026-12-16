"use client";

import { useState } from "react";

export default function TimelineSection({ timeline }) {
  const [activeTab, setActiveTab] = useState("experience");
  const items = timeline[activeTab] || [];

  return (
    <div className="timeline-wrapper">
      <div className="tab-switcher" role="tablist" aria-label="Timeline view">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "experience"}
          className={`tab-btn ${activeTab === "experience" ? "is-active" : ""}`}
          onClick={() => setActiveTab("experience")}
        >
          Experience
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "education"}
          className={`tab-btn ${activeTab === "education" ? "is-active" : ""}`}
          onClick={() => setActiveTab("education")}
        >
          Education
        </button>
      </div>

      <div key={activeTab} className="timeline-track">
        <div className="timeline-spine" aria-hidden="true" />
        {items.map((item, idx) => {
          const side = idx % 2 === 0 ? "is-left" : "is-right";
          return (
            <div
              key={`${item.org}-${item.period}`}
              className={`timeline-row ${side}`}
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="timeline-node" aria-hidden="true">
                {activeTab === "experience" ? (
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                )}
              </div>

              <article className="timeline-card glass-card">
                <div className="timeline-head">
                  <div>
                    <h3 className="timeline-org">{item.org}</h3>
                    <p className="timeline-role">
                      {item.title} · <span>{item.location}</span>
                    </p>
                  </div>
                  <span className="timeline-period">{item.period}</span>
                </div>

                <ul className="timeline-bullets">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>

                <div className="timeline-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
