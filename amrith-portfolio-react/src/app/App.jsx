import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioMeta, navigation } from "../data/portfolio";
import { Container } from "../components/Container";
import { SectionLabel } from "../components/SectionLabel";
import { ProjectsSection } from "../sections/ProjectsSection";
import { AboutSection } from "../sections/AboutSection";
import { SkillsSection } from "../sections/SkillsSection";
import { JourneySection } from "../sections/JourneySection";
import { HeroWorkspace } from "../components/HeroWorkspace";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-32% 0px -58% 0px" }
    );

    sections.forEach((section) => sectionObserver.observe(section));

    let revealObserver;
    if (!reduceMotion && "IntersectionObserver" in window) {
      const revealTargets = sections.flatMap((section) =>
        [...section.children].filter((child) => !child.classList.contains("container") || child.children.length > 0)
      );
      revealTargets.forEach((target) => target.classList.add("reveal-item"));
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
      );
      revealTargets.forEach((target) => revealObserver.observe(target));
    }

    let ticking = false;
    const updateProgress = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
        ticking = false;
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      sectionObserver.disconnect();
      revealObserver?.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleAnchorNavigation = (event, targetId) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    closeMenu();

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerOffset = window.innerWidth <= 700 ? 68 : 78;
    const destination = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset + 1);

    if (reduceMotion) {
      window.scrollTo({ top: destination, behavior: "auto" });
      return;
    }

    const start = window.scrollY;
    const distance = destination - start;
    const duration = Math.min(1050, Math.max(620, Math.abs(distance) * 0.42));
    let startTime = null;
    const easeInOutQuint = (progress) =>
      progress < 0.5
        ? 16 * progress * progress * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 5) / 2;

    const animateScroll = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min(1, (timestamp - startTime) / duration);
      window.scrollTo(0, start + distance * easeInOutQuint(progress));
      if (progress < 1) window.requestAnimationFrame(animateScroll);
    };

    window.requestAnimationFrame(animateScroll);
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="reading-progress" aria-hidden="true">
        <span style={{ width: `${scrollProgress}%` }} />
      </div>
      <header className="site-header">
        <Container className="nav-shell">
          <a className="wordmark" href="#home" onClick={(event) => handleAnchorNavigation(event, "home")} aria-label="Amrith S S home">AMRITH<span> S S</span></a>
          <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={activeSection === item.id ? "nav-link active" : "nav-link"} onClick={(event) => handleAnchorNavigation(event, item.id)}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="nav-cta" href="#contact" onClick={(event) => handleAnchorNavigation(event, "contact")}>Let's talk <ArrowUpRight size={14} /></a>
          <button className="mobile-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </Container>
      </header>

      <main id="main">
        <section className="hero-section" id="home">
          <Container className="hero-grid">
            <div className="hero-copy">
              <SectionLabel>Information Technology · Class of 2028</SectionLabel>
              <h1>Engineering ideas<br />into <em>digital experiences.</em></h1>
              <p className="hero-description">
                I'm {portfolioMeta.firstName}, an IT student exploring software development,
                data science and intelligent applications. I enjoy turning questions into
                practical things people can use.
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#projects" onClick={(event) => handleAnchorNavigation(event, "projects")}>Explore my work <ArrowUpRight size={16} /></a>
                <a className="text-link" href="#about" onClick={(event) => handleAnchorNavigation(event, "about")}>A little about me <ArrowDown size={15} /></a>
              </div>
              <div className="hero-mantra">EXPLORE <i>·</i> ENGINEER <i>·</i> CREATE <i>·</i> EVOLVE</div>
            </div>
<HeroWorkspace />
          </Container>
        </section>

        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <JourneySection />
        <section className="contact-section" id="contact">
          <Container>
            <div className="contact-topline">
              <SectionLabel>06 / Contact</SectionLabel>
              <span>OPEN TO GOOD CONVERSATIONS</span>
            </div>
            <div className="contact-inner">
              <div className="contact-copy">
                <h2>Let's build<br /><em>something useful.</em></h2>
                <p>Have an opportunity, an interesting idea or just want to connect? I'd be glad to hear from you.</p>
              </div>
              <div className="contact-actions">
                <a className="contact-link contact-link-primary" href={portfolioMeta.linkedin} target="_blank" rel="noreferrer">
                  <span><small>CONNECT ON LINKEDIN</small><strong>Let's connect professionally</strong></span>
                  <ArrowUpRight size={19} />
                </a>
                {portfolioMeta.email && !portfolioMeta.email.includes("YOUR_EMAIL") ? (
                  <a className="contact-link" href={`mailto:${portfolioMeta.email}`}>
                    <span><small>SEND AN EMAIL</small><strong>{portfolioMeta.email}</strong></span>
                    <ArrowUpRight size={19} />
                  </a>
                ) : (
                  <div className="contact-link contact-link-muted">
                    <span><small>EMAIL</small><strong>Email address will be added soon</strong></span>
                    <span className="contact-pending">TO BE ADDED</span>
                  </div>
                )}
                {portfolioMeta.github ? (
                  <a className="contact-link" href={portfolioMeta.github} target="_blank" rel="noreferrer">
                    <span><small>CODE & PROJECTS</small><strong>Explore GitHub</strong></span>
                    <ArrowUpRight size={19} />
                  </a>
                ) : (
                  <div className="contact-link contact-link-muted">
                    <span><small>GITHUB</small><strong>GitHub profile will be added soon</strong></span>
                    <span className="contact-pending">TO BE ADDED</span>
                  </div>
                )}
              </div>
            </div>
            <div className="contact-bottomline"><span>AMRITH S S · INFORMATION TECHNOLOGY</span><span>COIMBATORE, INDIA</span></div>
          </Container>
        </section>
      </main>
      <footer className="site-footer"><Container className="footer-inner"><span>© {new Date().getFullYear()} AMRITH S S</span><span>EXPLORE · ENGINEER · CREATE · EVOLVE</span><a href="#home" onClick={(event) => handleAnchorNavigation(event, "home")}>BACK TO TOP ↑</a></Container></footer>
    </>
  );
}