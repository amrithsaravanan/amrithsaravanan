import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, projectStatusLabel } from "../data/projects";
import { ProjectArtwork } from "../components/projects/ProjectArtwork";
import { Container } from "../components/Container";
import { SectionLabel } from "../components/SectionLabel";

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCaseTab, setActiveCaseTab] = useState("problem");
  const activeProject = projects[activeIndex];

  const caseTabs = [
    { id: "problem", label: "The challenge", eyebrow: "01 / PROBLEM" },
    { id: "approach", label: "The approach", eyebrow: "02 / APPROACH" },
    { id: "contribution", label: "My role", eyebrow: "03 / CONTRIBUTION" },
    { id: "learnings", label: "Key learnings", eyebrow: "04 / LEARNINGS" }
  ];

  const caseContent = {
    problem: activeProject.problem,
    approach: activeProject.approach,
    contribution: activeProject.contribution,
    learnings: activeProject.learnings
  };

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-heading">
      <Container>
        <div className="section-heading-row">
          <div>
            <SectionLabel>03 / Selected work</SectionLabel>
            <h2 id="projects-heading">A few things I've <em>been building.</em></h2>
          </div>
          <p className="section-intro">
            Four live projects across full-stack development, useful applications and machine learning.
            Explore each checkpoint to open its case study or launch the working project.
          </p>
        </div>

        <div className="adventure-board" aria-label="Project adventure path">
          <div className="board-topline">
            <span className="board-kicker">THE BUILDING JOURNEY</span>
            <span className="board-progress">4 PROJECTS · ONE CONTINUOUS PATH</span>
          </div>
          <div className="board-landscape">
            <svg className="board-route" viewBox="0 0 1000 560" role="img" aria-label="A winding path connects the four project checkpoints and continues to the next level">
              <defs>
                <marker id="path-arrow" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
                  <path d="M0 0 L9 4.5 L0 9 Z" fill="#a96b50" />
                </marker>
              </defs>
              <path className="route-shadow" d="M70 455 C125 455 145 365 230 350 S355 440 440 405 S530 245 625 255 S720 360 805 315 S890 190 950 105" />
              <path className="route-base" d="M70 455 C125 455 145 365 230 350 S355 440 440 405 S530 245 625 255 S720 360 805 315 S890 190 950 105" />
              <path className="route-dashes" d="M70 455 C125 455 145 365 230 350 S355 440 440 405 S530 245 625 255 S720 360 805 315 S890 190 950 105" />
              <path className="route-direction" d="M835 285 C875 250 895 190 930 142" markerEnd="url(#path-arrow)" />
            </svg>

            <div className="board-start board-marker" aria-label="Start of the project path">
              <span className="marker-flag">START</span>
              <span className="start-pin">✦</span>
            </div>

            {projects.map((project, index) => {
              const positions = [
                { left: "22%", top: "62%" },
                { left: "43%", top: "72%" },
                { left: "62%", top: "44%" },
                { left: "80%", top: "55%" }
              ];
              return (
                <button
                  key={project.id}
                  type="button"
                  className={`board-checkpoint${index === activeIndex ? " is-active" : ""}${index === 3 ? " is-player-stop" : ""}`}
                  style={positions[index]}
                  onClick={() => { setActiveIndex(index); setActiveCaseTab("problem"); }}
                  aria-pressed={index === activeIndex}
                  aria-label={`Open project ${project.number}: ${project.title}`}
                >
                  <span className="checkpoint-platform">
                    <span className="checkpoint-art"><ProjectArtwork project={project} compact /></span>
                  </span>
                  <span className="checkpoint-caption">
                    <small>PROJECT {project.number}</small>
                    <strong>{project.shortTitle}</strong>
                  </span>
                  {index === 3 && (
                    <span className="board-player" aria-label="Player standing at the current project">
                      <span className="player-shadow" />
                      <span className="player-body"><i /><b /></span>
                      <span className="player-label">YOU ARE HERE</span>
                    </span>
                  )}
                  <span className="checkpoint-glow" />
                </button>
              );
            })}

            <div className="board-next-level" aria-label="The path continues to the next level">
              <span className="next-level-orbit"><i>↗</i></span>
              <small>UP AHEAD</small>
              <strong> NEXT LEVEL</strong>
              <span className="next-level-sub">More to build</span>
            </div>
            <div className="board-landscape-note">THE JOURNEY CONTINUES <span>↗</span></div>
          </div>
          <div className="board-legend">
            <span><i className="legend-dot active" /> Selected checkpoint</span>
            <span><i className="legend-dot" /> Explore a project</span>
            <span className="board-hint">Choose any platform to explore its story</span>
          </div>
        </div>

        <div className="project-stage board-project-detail" aria-live="polite">
          <div className="project-stage-art">
            <ProjectArtwork project={activeProject} />
          </div>
          <div className="project-stage-copy">
            <div className="project-detail-topline">
              <span>{activeProject.number} / 04</span>
              <span className="status-label">{projectStatusLabel[activeProject.status]}</span>
            </div>
            <h3>{activeProject.title}</h3>
            <p className="project-tagline">{activeProject.tagline}</p>
            <p className="project-summary">{activeProject.summary}</p>
            {activeProject.technologies.length > 0 && (
              <div className="project-tech-list">
                {activeProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
            )}
            <button className="project-text-action" type="button" onClick={() => document.getElementById("project-notes")?.scrollIntoView({ behavior: "smooth", block: "center" })}>
              Explore case study <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="project-notes" id="project-notes">
          <div className="project-notes-heading">
            <div>
              <SectionLabel>PROJECT CASE STUDY / {activeProject.number}</SectionLabel>
              <h3>{activeProject.title}</h3>
            </div>
            <span className="case-study-type">{activeProject.projectType}</span>
          </div>

          <div className="case-study-tabs" role="tablist" aria-label={`${activeProject.title} case study sections`}>
            {caseTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`case-tab-${tab.id}`}
                aria-selected={activeCaseTab === tab.id}
                aria-controls="case-study-panel"
                className={activeCaseTab === tab.id ? "case-study-tab active" : "case-study-tab"}
                onClick={() => setActiveCaseTab(tab.id)}
              >
                <small>{tab.eyebrow}</small>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="case-study-panel" id="case-study-panel" role="tabpanel" aria-labelledby={`case-tab-${activeCaseTab}`}>
            <div className="case-study-panel-label">{caseTabs.find((tab) => tab.id === activeCaseTab)?.eyebrow}</div>
            {activeCaseTab === "learnings" ? (
              <ul className="case-study-learning-list">
                {caseContent.learnings.map((item) => <li key={item}>{item}</li>)}
              </ul>
            ) : (
              <p>{caseContent[activeCaseTab]}</p>
            )}
          </div>

          <div className="case-study-stack">
            {activeProject.technologies.length > 0 && (
              <div>
                <span className="case-study-overline">TECHNOLOGY STACK</span>
                <div className="project-tech-list">
                  {activeProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>
            )}
            <div className="case-study-highlights">
              <span className="case-study-overline">PROJECT HIGHLIGHTS</span>
              <ul>{activeProject.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>

          {activeProject.links.length > 0 && (
            <div className="verified-project-links">
              {activeProject.links.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={14} /></a>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}