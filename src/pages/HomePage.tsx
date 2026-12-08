import DatasetFeature from "../components/DatasetFeature";
import { ArrowRight, ArrowUpRight, Award, BrainCircuit, CodeXml, Database, Microscope } from "lucide-react";
import FindMeOnline from "../components/FindMeOnline";
import { Link } from "../components/PortfolioLink";
import SoftwareEngineeringSection from "../components/SoftwareEngineeringSection";
import { links, primaryPortraitPath, profile, projects, publications } from "../data/portfolio";

const researchAreas = [
  { title: "Medical AI", text: "Deep-learning systems for medical imaging, clinical workflows, and explainable decision support.", image: "/research-medical-ai.jpg" },
  { title: "Computer Vision", text: "CNN and transfer-learning approaches for healthcare and precision agriculture.", image: "/research-computer-vision.jpg" },
  { title: "Data Science", text: "Evidence-led modelling, comparative evaluation, and sustainable machine learning.", image: "/research-data-science.jpg" },
];

const expertiseItems = [
  ["Software", "Engineer"],
  ["Full-Stack", "TypeScript · React · Go"],
  ["AI/ML", "Engineer"],
  ["Medical AI", "Researcher"],
  [String(publications.length), "Publications"],
  ["Computer", "Vision"],
  ["Green ML", "Sustainable Computing"],
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="reference-home-hero">
        <div className="home-hero-atmosphere" aria-hidden="true" />
        <div className="reference-hero-grid">
          <img className="reference-portrait" src={primaryPortraitPath} alt="Md. Sanwarul Islam, Software Engineer, AI/ML Engineer and Researcher from Bangladesh" width="603" height="707" sizes="(max-width: 820px) 88vw, (max-width: 1180px) 410px, 440px" loading="eager" decoding="async" fetchPriority="high" />
          <div className="reference-hero-copy">
            <h1>{profile.name}</h1>
            <p className="reference-role">{profile.headline}</p>
            <p className="identity-aka">{profile.akaText}</p>
            <div className="reference-bio">{profile.bioParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <div className="reference-socials"><a href={links.linkedin} target="_blank" rel="noopener noreferrer"><img src="/Rectangle9.png" alt="" /><span>LinkedIn</span></a><a href={links.github} target="_blank" rel="noopener noreferrer"><img src="/Rectangle10.png" alt="" /><span>GitHub</span></a><a href={links.scholar} target="_blank" rel="noopener noreferrer"><img src="/Rectangle8.png" alt="" /><span>Scholar</span></a></div>
          </div>
        </div>
      </section>

      <section className="expertise-strip" aria-label="Areas of expertise"><div className="expertise-marquee"><div className="expertise-track">{[...expertiseItems, ...expertiseItems].map(([highlight, label], index) => <div className="expertise-item" key={`${highlight}-${index}`} aria-hidden={index >= expertiseItems.length}><strong>{highlight}</strong><span>{label}</span></div>)}</div></div></section>

      <SoftwareEngineeringSection tone="white" liveOnly />

      <section className="section cream"><div className="container"><div className="section-heading"><div><span className="eyebrow">B · AI &amp; Research</span><h2>Research with real-world purpose</h2></div><Link className="text-link" to="/research">View research <ArrowRight /></Link></div><div className="image-card-grid">{researchAreas.map((area) => <article className="image-card" key={area.title}><div className="image-card-media"><img src={area.image} alt={`${area.title} research visualization`} sizes="(max-width: 720px) 100vw, (max-width: 980px) 50vw, 33vw" loading="lazy" decoding="async" /></div><div className="image-card-body"><h3>{area.title}</h3><p>{area.text}</p></div></article>)}</div></div></section>

      <DatasetFeature />

      <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">C · Academic output</span><h2>Featured publications</h2></div><Link className="text-link" to="/publications">All publications <ArrowRight /></Link></div><div className="publication-list">{publications.slice(0, 3).map((publication, index) => <article className="publication-row" key={publication.title}><span className="publication-number">0{index + 1}</span><div><div className="meta"><span>{publication.area}</span><span>{publication.year}</span></div><h3>{publication.title}</h3><p>{publication.venue}</p></div><a href={publication.url ?? links.scholar} target="_blank" rel="noopener noreferrer" aria-label={`View ${publication.title}`}><ArrowRight /></a></article>)}</div></div></section>

      <section className="award-band"><div className="container award-grid"><div className="award-icon"><Award /></div><div><span className="eyebrow light">D · Recognition</span><h2>Springer ICDMIS 2024 Best Paper Award</h2><p>“Prediction of Glioblastoma Using 3D-CNN” — recognized for its contribution to medical-image analysis and AI research.</p></div><a className="button light" href={links.award} target="_blank" rel="noopener noreferrer">Award details <ArrowRight /></a></div></section>

      <section className="section warm"><div className="container"><div className="section-heading"><div><span className="eyebrow">Applied engineering</span><h2>Projects beyond the paper</h2></div><Link className="text-link" to="/projects">Explore projects <ArrowRight /></Link></div><div className="project-preview-grid">{projects.slice(0, 3).map((project, i) => <article className={`project-preview${project.featured ? " is-live" : ""}`} key={project.title}><div className="project-preview-image"><img src={project.image} alt={`${project.title} project preview`} sizes="(max-width: 720px) 100vw, (max-width: 980px) 50vw, 33vw" loading="lazy" decoding="async" /><span>0{i + 1}</span>{project.featured && <b className="preview-live-badge"><i aria-hidden="true" /> Live</b>}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.stack.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>{project.liveUrl && <a className="preview-live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">View live project <ArrowUpRight /></a>}</article>)}</div></div></section>

      <section className="section capability-section"><div className="container capability-grid"><div><span className="eyebrow">Core capabilities</span><h2>Software architecture meets research rigor.</h2><p>I combine production software engineering with academic machine-learning methodology to build systems that are fast, maintainable, and measurable.</p></div><div className="capability-list"><div><CodeXml /><span><strong>Software &amp; web engineering</strong>Full-stack TypeScript, React, Next.js, Astro, Go, and PostgreSQL web applications</span></div><div><BrainCircuit /><span><strong>AI &amp; ML development</strong>Deep learning, computer vision, medical AI, and energy-aware Green Machine Learning</span></div><div><Microscope /><span><strong>Academic research</strong>Experimental design, comparative evaluation, and peer-reviewed Springer &amp; IEEE publishing</span></div><div><Database /><span><strong>Data &amp; healthcare platforms</strong>Telemedicine workflows, analytics dashboards, REST APIs, and production deployment</span></div></div></div></section>

      <FindMeOnline tone="cream" />
    </div>
  );
}
