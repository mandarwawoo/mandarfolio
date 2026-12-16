"use client";

import { useState } from "react";

export default function TechStack({ skills }) {
  const categories = Object.keys(skills);
  const [activeTab, setActiveTab] = useState(categories[0]);
  const items = skills[activeTab] || [];

  return (
    <div className="skills-wrapper">
      <div className="tab-switcher" role="tablist" aria-label="Skill categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeTab === category}
            className={`tab-btn ${activeTab === category ? "is-active" : ""}`}
            onClick={() => setActiveTab(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div key={activeTab} className="skills-grid">
        {items.map((skill, idx) => (
          <div
            key={skill.name}
            className="skill-card glass-card"
            style={{ animationDelay: `${idx * 45}ms` }}
          >
            <div
              className="skill-icon-ring"
              style={{
                borderColor: `${skill.color}33`,
                color: skill.color
              }}
            >
              <span>{skill.short}</span>
            </div>
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
