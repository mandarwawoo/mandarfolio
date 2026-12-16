"use client";

import { useState } from "react";

const CATEGORIES = ["All", "Full Stack", "Frontend", "Backend"];

function ProjectCard({ project, index }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 6).toFixed(2)),
      ry: Number((x * 6).toFixed(2))
    });
  }

  return (
    <article
      className={`project-card glass-card accent-${project.accent}`}
      style={{
        animationDelay: `${index * 60}ms`,
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
      }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <div className="project-preview">
        <div className="preview-mockup">
          <div className="mockup-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="mockup-body">
            <div className="mockup-line w-60" />
            <div className="mockup-line w-85" />
            <div className="mockup-chips">
              <span />
              <span />
              <span />
            </div>
          </div>
          <span className="preview-index">{project.id}</span>
        </div>

        <div className="project-overlay">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="overlay-btn"
          >
            Live Demo ↗
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="overlay-btn overlay-btn-outline"
          >
            GitHub ↗
          </a>
        </div>
      </div>

      <div className="project-content">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
          <span className="project-id">{project.id}</span>
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <ul className="project-tech">
          {project.tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function ProjectsSection({ projects }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const visibleProjects = showAll ? filtered : filtered.slice(0, 4);
  const canExpand = filtered.length > 4;

  return (
    <div className="projects-wrapper">
      <div className="tab-switcher" role="tablist" aria-label="Project categories">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`tab-btn ${activeCategory === category ? "is-active" : ""}`}
            onClick={() => {
              setActiveCategory(category);
              setShowAll(false);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div key={activeCategory} className="projects-grid">
        {visibleProjects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>

      {canExpand && (
        <div className="projects-more">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "Show Less" : `View All Projects (${filtered.length})`}
          </button>
        </div>
      )}
    </div>
  );
}
