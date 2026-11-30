import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "../components/Container";
import { SectionLabel } from "../components/SectionLabel";
import { skillGroups } from "../data/skills";

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState("programming");
  const selected = skillGroups.find((group) => group.id === activeGroup) ?? skillGroups[0];

  return (
    <section className="skills-section" id="skills">
      <Container>
        <div className="skills-heading">
          <div>
            <SectionLabel>04 / Skills</SectionLabel>
            <h2>Tools I use to <em>make things.</em></h2>
          </div>
          <p className="skills-intro">A growing toolkit shaped by hands-on projects, coursework and consistent practice. Select a category to explore.</p>
        </div>

        <div className="skills-layout">
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">
            {skillGroups.map((group) => (
              <button
                className={activeGroup === group.id ? "skill-tab active" : "skill-tab"}
                key={group.id}
                id={`tab-${group.id}`}
                type="button"
                role="tab"
                aria-selected={activeGroup === group.id}
                aria-controls="skill-panel"
                onClick={() => setActiveGroup(group.id)}
              >
                <span>{group.eyebrow}</span>
                <strong>{group.label}</strong>
                <ArrowUpRight size={17} />
              </button>
            ))}
          </div>

          <div className="skill-panel" id="skill-panel" role="tabpanel" aria-labelledby={`tab-${selected.id}`}>
            <div className="skill-panel-top">
              <div><span className="skill-eyebrow">{selected.eyebrow}</span><h3>{selected.label}</h3></div>
              <span className="skill-count">{String(selected.skills.length).padStart(2, "0")} SKILLS</span>
            </div>
            <p className="skill-description">{selected.description}</p>
            <div className="skill-list">
              {selected.skills.map((skill) => (
                <article className="skill-item" key={skill.name}>
                  <div className="skill-item-main">
                    <span className="skill-check"><Check size={13} /></span>
                    <div><h4>{skill.name}</h4>{skill.evidence && <p>{skill.evidence}</p>}</div>
                  </div>
                  <span className={`skill-level ${skill.level.toLowerCase().replaceAll(" ", "-")}`}>{skill.level}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
        <p className="skills-footnote">Skill labels describe practical exposure, not a ranking or a percentage score.</p>
      </Container>
    </section>
  );
}
