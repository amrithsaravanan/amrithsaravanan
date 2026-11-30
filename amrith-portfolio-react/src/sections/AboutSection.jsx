import { ArrowUpRight, BrainCircuit, Code2, GraduationCap } from "lucide-react";
import { Container } from "../components/Container";
import { SectionLabel } from "../components/SectionLabel";
import { portfolioMeta } from "../data/portfolio";

const highlights = [
  {
    icon: GraduationCap,
    title: "Learning by doing",
    text: "Pursuing a B.Tech in Information Technology and strengthening my fundamentals through coursework and practice."
  },
  {
    icon: Code2,
    title: "Building practical projects",
    text: "Creating personal projects across web development and machine learning, from the first idea to a working application."
  },
  {
    icon: BrainCircuit,
    title: "Curious about intelligent systems",
    text: "Exploring data science, machine learning and the ways software can solve useful, real-world problems."
  }
];

export function AboutSection() {
  return (
    <section className="about-section section-tint" id="about">
      <Container>
        <div className="about-heading">
          <SectionLabel>02 / About</SectionLabel>
          <p className="about-kicker">A little context. A lot still to explore.</p>
        </div>

        <div className="about-main">
          <div className="about-lead">
            <h2>Curious by nature.<br /><em>Engineer by practice.</em></h2>
            <p className="about-intro">
              I'm {portfolioMeta.fullName}, a B.Tech Information Technology student at
              {" "}{portfolioMeta.institution}. I enjoy learning how technology works
              and turning that knowledge into useful digital experiences.
            </p>
            <p className="about-support">
              My interests span software development, data science and AI/ML. I learn
              best by building, experimenting, solving problems and improving what
              I've made along the way.
            </p>
            <a className="about-link" href="#projects">See what I've been building <ArrowUpRight size={15} /></a>
          </div>

          <div className="about-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="about-highlight" key={item.title}>
                  <div className="about-highlight-top">
                    <span>0{index + 1}</span>
                    <Icon size={19} strokeWidth={1.6} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
        <div className="about-footer">
          <span>{portfolioMeta.role}</span>
          <span>{portfolioMeta.institution}</span>
          <span>Expected graduation · {portfolioMeta.graduationYear}</span>
        </div>
      </Container>
    </section>
  );
}
