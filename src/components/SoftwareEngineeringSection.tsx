import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, CodeXml, ExternalLink } from "lucide-react";
import { Link } from "./PortfolioLink";
import { homepageLiveProjects, projects, softwareExperience, softwareTechnologies } from "../data/portfolio";

const featuredSoftwareTitles = new Set([
  "Upasham Plus",
  "FameX 24/7",
  "Fame IT Networks",
  "AI Office",
  "HotelOS",
  "Bombastic IELTS",
]);

const featuredSoftwareProjects = projects.filter((project) => featuredSoftwareTitles.has(project.title));

type Props = {
  tone?: "white" | "cream";
  liveOnly?: boolean;
};

export default function SoftwareEngineeringSection({ tone = "white", liveOnly = false }: Props) {
  return (
    <section
      id="software-engineering"
      className={tone === "cream" ? "section cream se-section" : "section se-section"}
      aria-labelledby="software-engineering-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A · Software engineering</span>
            <h2 id="software-engineering-title">Software Engineering &amp; Professional Experience</h2>
          </div>
          <Link className="text-link" to="/projects">
            All {projects.length} software &amp; AI projects <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="se-experience-grid">
          {softwareExperience.map((item, index) => {
            const Icon = index === 0 ? BriefcaseBusiness : Code2;
            return (
              <article className="se-role-card" key={`${item.organization}-${item.period}`}>
                <div className="se-role-head">
                  <span className="se-role-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div className="se-role-meta">
                    <time>{item.period}</time>
                    <h3>{item.role}</h3>
                    <p className="se-organization">
                      <a href={item.organizationUrl} target="_blank" rel="noopener noreferrer">
                        {item.organization} <ExternalLink aria-hidden="true" />
                      </a>
                    </p>
                  </div>
                </div>
                <p className="se-role-summary">{item.summary}</p>
                <ul className="se-role-list">
                  {item.responsibilities.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="tag-row se-stack-row">
                  {item.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="se-tech-panel">
          <div>
            <span className="eyebrow">Core engineering stack</span>
            <h3>Frontend, web application &amp; full-stack engineering</h3>
            <p>
              Hands-on production experience designing responsive user interfaces, role-based web portals, telemedicine
              systems, REST APIs, and database-backed platforms alongside machine-learning workflows.
            </p>
          </div>
          <ul className="se-tech-chips" aria-label="Software engineering technologies">
            {softwareTechnologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>

        <div className="se-projects-header">
          <h3>{liveOnly ? "Live software applications" : "Practical software applications & repositories"}</h3>
          <span>{liveOnly ? "Published applications you can explore" : "Selected production builds and GitHub codebases"}</span>
        </div>

        <div className={liveOnly ? "se-projects-grid se-live-projects" : "se-projects-grid"}>
          {(liveOnly ? homepageLiveProjects : featuredSoftwareProjects).map((project) => (
            <article className="about-selected-card se-project-card" key={project.title}>
              <div className="meta">
                {project.categories.map((cat) => (
                  <span key={cat}>{cat}</span>
                ))}
                <span>{project.stack[0]}</span>
              </div>
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <div className="pub-actions">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Live application <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    GitHub repository <CodeXml aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
