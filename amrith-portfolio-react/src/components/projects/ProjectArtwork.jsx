export function ProjectArtwork({ project, compact = false }) {
  return (
    <div
      className={`project-artwork artwork-${project.cover.variant}${compact ? " artwork-compact" : ""}`}
      aria-label={`${project.title} visual`}
      role="img"
    >
      <div className="artwork-grid" />
      <div className="artwork-topline">
        <span>{project.cover.eyebrow}</span>
        <span>{project.number} / 04</span>
      </div>
      <div className="artwork-main">
        <div className="artwork-orbit orbit-one" />
        <div className="artwork-orbit orbit-two" />
        <div className="artwork-copy">
          <span className="artwork-kicker">AMRITH S S · PROJECT SERIES</span>
          <strong>{project.cover.visualTitle}</strong>
          <small>{project.cover.visualSubtitle}</small>
        </div>
        <div className="artwork-object" aria-hidden="true">
          {project.cover.variant === "recipe" && <><i className="recipe-leaf" /><i className="recipe-plate" /><i className="recipe-dot" /></>}
          {project.cover.variant === "health" && <><i className="health-cross">+</i><i className="health-ring" /></>}
          {project.cover.variant === "cinema" && <><i className="cinema-disc" /><i className="cinema-ticket" /></>}
          {project.cover.variant === "safety" && <><i className="safety-shield">✓</i><i className="safety-message" /></>}
        </div>
      </div>
      <div className="artwork-bottomline">
        <span>SELECTED WORK</span>
        <span>{project.category.toUpperCase()}</span>
      </div>
    </div>
  );
}