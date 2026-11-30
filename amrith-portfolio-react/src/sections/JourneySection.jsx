import { ArrowUpRight, BookOpen, Code2, Compass, Flag } from "lucide-react";
import { Container } from "../components/Container";
import { SectionLabel } from "../components/SectionLabel";

const journeySteps = [
  {
    number: "01",
    label: "The foundation",
    title: "Learning the fundamentals",
    description: "Building a strong base through my B.Tech in Information Technology at Dr. Mahalingam College of Engineering and Technology.",
    note: "Academic foundation",
    icon: BookOpen
  },
  {
    number: "02",
    label: "The builder",
    title: "Turning concepts into projects",
    description: "Applying what I learn through personal projects across web development, machine learning and practical problem-solving.",
    note: "4 personal projects",
    icon: Code2
  },
  {
    number: "03",
    label: "The explorer",
    title: "Expanding my toolkit",
    description: "Continuing to develop programming, data, software development and problem-solving skills through hands-on practice.",
    note: "Always learning",
    icon: Compass
  },
  {
    number: "04",
    label: "The next milestone",
    title: "Preparing for what comes next",
    description: "Focused on placement preparation, strengthening DSA and aptitude, and growing into an industry-ready engineer.",
    note: "Graduation target · 2028",
    icon: Flag
  }
];

export function JourneySection() {
  return (
    <section className="journey-section section-tint" id="journey">
      <Container>
        <div className="journey-heading">
          <div>
            <SectionLabel>05 / Journey</SectionLabel>
            <h2>Progress, one <em>step at a time.</em></h2>
          </div>
          <p>Every project starts with learning. Every next step is a chance to get better.</p>
        </div>

        <div className="journey-steps">
          {journeySteps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="journey-step" key={step.number}>
                <div className="journey-step-top">
                  <span className="journey-number">{step.number}</span>
                  <span className="journey-icon"><Icon size={19} strokeWidth={1.6} /></span>
                </div>
                <span className="journey-label">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="journey-note"><span />{step.note}</div>
              </article>
            );
          })}
        </div>
        <div className="journey-bottomline">
          <span>THE PROCESS IS STILL IN MOTION</span>
          <span>EXPLORE <i>·</i> ENGINEER <i>·</i> CREATE <i>·</i> EVOLVE</span>
        </div>
      </Container>
    </section>
  );
}
