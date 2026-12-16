"use client";

import { useState } from "react";

const FLOATING_BADGES = [
  { label: "Next.js", pos: "badge-tl", delay: "0s" },
  { label: "React", pos: "badge-tr", delay: "0.8s" },
  { label: "Node.js", pos: "badge-bl", delay: "1.4s" },
  { label: "SQL", pos: "badge-br", delay: "2.1s" }
];

export default function InteractiveHeroCard({ heroCode }) {
  const [tab, setTab] = useState("code");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 10).toFixed(2)),
      ry: Number((x * 12).toFixed(2))
    });
  }

  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <div
      className="hero-visual"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {FLOATING_BADGES.map((badge) => (
        <div
          key={badge.label}
          className={`floating-badge ${badge.pos}`}
          style={{ animationDelay: badge.delay }}
        >
          {badge.label}
        </div>
      ))}

      <div
        className="code-window glass-card"
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
      >
        <div className="window-bar">
          <div className="window-dots" aria-hidden="true">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>

          <div className="window-tabs" role="tablist" aria-label="Hero card tabs">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "code"}
              className={`window-tab ${tab === "code" ? "is-active" : ""}`}
              onClick={() => setTab("code")}
            >
              {heroCode.fileName}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "logs"}
              className={`window-tab ${tab === "logs" ? "is-active" : ""}`}
              onClick={() => setTab("logs")}
            >
              {heroCode.logName}
            </button>
          </div>
        </div>

        <div className="window-body">
          {tab === "code" ? (
            <pre className="code-block">
              <code>
                {heroCode.snippet.map((line, i) => (
                  <div key={i} className="code-line">
                    <span className="line-num">{i + 1}</span>
                    <span className="tok-key">{line.key}</span>
                    {line.val && <span className="tok-val"> {line.val}</span>}
                    {line.rest && <span className="tok-rest">{line.rest}</span>}
                  </div>
                ))}
              </code>
            </pre>
          ) : (
            <div className="log-block">
              {heroCode.logs.map((entry, i) => (
                <div key={i} className="log-line">
                  <span
                    className={`log-level ${
                      entry.level === "READY" ? "is-ready" : ""
                    }`}
                  >
                    [{entry.level}]
                  </span>
                  <span className="log-text">{entry.text}</span>
                </div>
              ))}
            </div>
          )}

          <div className="window-footer">
            <span className="cluster-status">
              <span className="status-dot" aria-hidden="true" />
              Status: Healthy
            </span>
            <span className="window-stack">Next.js • JS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
