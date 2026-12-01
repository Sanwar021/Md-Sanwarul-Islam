import { ArrowUpRight, CodeXml } from "lucide-react";
import { useMemo, useState } from "react";
import PageHero from "../components/PageHero";
import { projects } from "../data/portfolio";

const filters = ["All", ...new Set(projects.flatMap(project => project.categories))];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");
  const filtered = useMemo(() => active === "All" ? projects : projects.filter((project) => project.categories.includes(active)), [active]);
  return <>
    <PageHero eyebrow="Projects" title="Practical systems built with research thinking." description="Selected AI experiments, data products, healthcare platforms, and interface work—each shaped by a focus on clarity, usability, and measurable outcomes." />
    <section className="section warm"><div className="container"><div className="filter-bar" aria-label="Filter projects">{filters.map((filter) => <button type="button" key={filter} className={active === filter ? "active" : ""} aria-pressed={active === filter} onClick={() => setActive(filter)}>{filter}</button>)}</div><div className="projects-grid">{filtered.map((project) => <article className={`project-card${project.featured ? " featured-project" : ""}`} key={project.title}><div className={project.image ? "project-image" : "project-source"}>{project.image && <img src={project.image} alt={`${project.title} interface`} sizes="(max-width: 980px) 100vw, 50vw" loading="lazy" decoding="async" />}{project.featured && <span className="live-status"><i aria-hidden="true" /> Live project</span>}<div className="project-categories">{project.categories.map((category) => <span key={category}>{category}</span>)}</div></div><div className="project-card-body"><div className="project-title-row"><h2>{project.title}</h2>{project.liveUrl && <span>Running now</span>}</div><p>{project.description}</p><div className="tag-row">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div><div className="project-links">{project.liveUrl && <a className="live-project-link" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} live website`}>Visit live website <ArrowUpRight /></a>}{project.github && <a href={project.github} target="_blank" rel="noreferrer"><CodeXml /> GitHub</a>}</div></div></article>)}</div>{filtered.length === 0 && <p className="empty-state">No projects in this category yet.</p>}</div></section>
  </>;
}
