import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Reveal from "@/components/Reveal";
import Typewriter from "@/components/Typewriter";
import InteractiveHeroCard from "@/components/InteractiveHeroCard";
import CountUp from "@/components/CountUp";
import TechStack from "@/components/TechStack";
import ProjectsSection from "@/components/ProjectsSection";
import TimelineSection from "@/components/TimelineSection";
import ContactSection from "@/components/ContactSection";
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  const {
    name,
    initials,
    role,
    availability,
    location,
    typingPhrases,
    bio,
    heroCode,
    about,
    skills,
    projects,
    timeline,
    contact
  } = portfolioData;

  return (
    <div id="top" className="site-shell">
      <ScrollProgress />

      {/* Ambient animated backdrop */}
      <div className="bg-orbs" aria-hidden="true">
        <div className="orb orb-cyan" />
        <div className="orb orb-indigo" />
        <div className="hero-grid-dots" />
      </div>

      <Navbar initials={initials} name={name} role={role} />

      <main className="container main-content">
        {/* Hero */}
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-animate hero-delay-1 status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{availability}</span>
              </div>

              <h1 className="hero-animate hero-delay-2 hero-title">
                Hi, I&apos;m <span className="gradient-text">{name}</span>
              </h1>

              <div className="hero-animate hero-delay-3 hero-typing-row">
                <Typewriter phrases={typingPhrases} />
              </div>

              <p className="hero-animate hero-delay-4 hero-bio">{bio}</p>

              <div className="hero-animate hero-delay-5 hero-actions">
                <a href="#projects" className="btn btn-primary">
                  View Projects <span className="arrow">→</span>
                </a>
                <a href="#about" className="btn btn-secondary">
                  About Me
                </a>
              </div>

              <div className="hero-animate hero-delay-5 hero-socials">
                <span className="socials-label">PROFILES:</span>
                {contact.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hero-social-btn"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>

            <div className="hero-animate hero-delay-3">
              <InteractiveHeroCard heroCode={heroCode} />
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <Reveal>
            <div className="section-heading">
              <span className="section-kicker">01 // Engineering Profile</span>
              <h2 className="section-title">About Me</h2>
            </div>
          </Reveal>

          <div className="about-layout">
            <Reveal delay={70}>
              <div className="profile-card glass-card">
                <div className="profile-avatar" aria-hidden="true">
                  <span>{initials}</span>
                </div>
                <p className="profile-badge">{about.badgeText}</p>
                <h3 className="profile-name">{name}</h3>
                <p className="profile-role">{role}</p>
                <p className="profile-loc">{location}</p>
              </div>
            </Reveal>

            <Reveal delay={130}>
              <div className="about-body">
                <div className="about-paragraphs">
                  {about.paragraphs.map((text, i) => (
                    <p key={i}>{text}</p>
                  ))}
                </div>

                <div className="metrics-grid">
                  {about.metrics.map((metric) => (
                    <div key={metric.label} className="metric-card glass-card">
                      <div className="metric-val gradient-text">
                        <CountUp target={metric.value} suffix={metric.suffix} />
                      </div>
                      <div className="metric-label">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <div className="about-cta-row">
                  <a href={about.resumeUrl} className="btn btn-primary">
                    Get in Touch <span className="arrow">→</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Tech Stack */}
        <section id="skills" className="section">
          <Reveal>
            <div className="section-heading">
              <span className="section-kicker">02 // Capabilities</span>
              <h2 className="section-title">Tech Stack</h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <TechStack skills={skills} />
          </Reveal>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <Reveal>
            <div className="section-heading">
              <span className="section-kicker">03 // Selected Work</span>
              <h2 className="section-title">Projects</h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <ProjectsSection projects={projects} />
          </Reveal>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="section">
          <Reveal>
            <div className="section-heading">
              <span className="section-kicker">04 // Journey</span>
              <h2 className="section-title">Experience &amp; Education</h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <TimelineSection timeline={timeline} />
          </Reveal>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact-section">
          <Reveal>
            <div className="section-heading">
              <span className="section-kicker">05 // Get In Touch</span>
              <h2 className="section-title">Contact</h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <ContactSection contact={contact} location={location} />
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © 2026 {name}. Built with Next.js &amp; JavaScript.
          </span>
          <a href="#top" className="back-to-top">
            Back to Top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
