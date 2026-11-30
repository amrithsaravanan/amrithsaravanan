import { ArrowUpRight } from "lucide-react";
import { projectStatusLabel } from "../../data/projects";
import { ProjectArtwork } from "./ProjectArtwork";
export function ProjectCard({ project, active, onSelect }) {
  return (
    <article className={`project-card${active ? " is-active" : ""}`}>
      <button
        className="project-card-button"
        type="button"
        onClick={onSelect}
        aria-label={`Select project ${project.title}`}
        aria-pressed={active}
      >
        <ProjectArtwork project={project} compact />
        <div className="project-card-meta">
          <span>{project.number} / PROJECT</span>
          <span className="project-card-status">{projectStatusLabel[project.status]}</span>
        </div>
        <h3>{project.shortTitle}</h3>
        <p>{project.tagline}</p>
        <span className="project-card-open">Explore project <ArrowUpRight size={14} /></span>
      </button>
    </article>
  );
}