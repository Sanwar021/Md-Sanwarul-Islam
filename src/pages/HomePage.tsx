import { ArrowRight, ArrowUpRight, Award, BrainCircuit, Database, Microscope } from "lucide-react";
import { Link } from "react-router-dom";
import { links, projects, publications } from "../data/portfolio";

const researchAreas = [
  { title: "Medical AI", text: "Deep-learning systems for medical imaging, clinical workflows, and explainable decision support.", image: "/research-medical-ai.jpg" },
  { title: "Computer Vision", text: "CNN and transfer-learning approaches for healthcare and precision agriculture.", image: "/research-computer-vision.jpg" },
  { title: "Data Science", text: "Evidence-led modelling, comparative evaluation, and reproducible analytics.", image: "/research-data-science.jpg" },
];

const expertiseItems = [
  ["Health", "Researcher"],
  ["10+", "Publications"],
  ["UI/UX", "Design"],
  ["AI/ML", "Develop"],
  ["Event", "Planner"],
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="reference-home-hero">
        <div className="home-hero-atmosphere" aria-hidden="true" />
        <div className="reference-hero-grid">
          <img className="reference-portrait" src="/Rectangle3.png" alt="Md Sanwarul Islam" loading="eager" decoding="async" />
          <div className="reference-hero-copy">
            <h1>Md Sanwarul Islam</h1>
            <p className="reference-role">Data Scientist, Researcher, Developer<br />&amp; Event Planner</p>
            <div className="reference-bio"><p>Dynamic researcher and programmer with expertise in deep learning, data analysis, and AI development. An award-winning contributor passionate about solving real-world problems with artificial intelligence.</p><p>I&rsquo;m a Computer Science and Engineering graduate from East West University. My work includes an award-winning medical image analysis project using 3D CNNs.</p><p>Since 2022, I&rsquo;ve developed AI solutions for healthcare and agriculture, published research papers, and organized technology events connecting students with industry professionals.</p></div>
            <div className="reference-socials"><a href={links.scholar} target="_blank" rel="noreferrer"><img src="/Rectangle8.png" alt="" /><span>Scholar</span></a><a href={links.github} target="_blank" rel="noreferrer"><img src="/Rectangle10.png" alt="" /><span>GitHub</span></a><a href={links.linkedin} target="_blank" rel="noreferrer"><img src="/Rectangle9.png" alt="" /><span>LinkedIn</span></a></div>
          </div>
        </div>
      </section>

      <section className="expertise-strip" aria-label="Areas of expertise"><div className="expertise-marquee"><div className="expertise-track">{[...expertiseItems, ...expertiseItems].map(([highlight, label], index) => <div className="expertise-item" key={`${highlight}-${index}`} aria-hidden={index >= expertiseItems.length}><strong>{highlight}</strong><span>{label}</span></div>)}</div></div></section>

      <section className="section cream"><div className="container"><div className="section-heading"><div><span className="eyebrow">Selected work</span><h2>Research with real-world purpose</h2></div><Link className="text-link" to="/research">View research <ArrowRight /></Link></div><div className="image-card-grid">{researchAreas.map((area) => <article className="image-card" key={area.title}><div className="image-card-media"><img src={area.image} alt={`${area.title} research visualization`} loading="lazy" decoding="async" /></div><div className="image-card-body"><h3>{area.title}</h3><p>{area.text}</p></div></article>)}</div></div></section>

      <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">Academic output</span><h2>Featured publications</h2></div><Link className="text-link" to="/publications">All publications <ArrowRight /></Link></div><div className="publication-list">{publications.slice(0, 3).map((publication, index) => <article className="publication-row" key={publication.title}><span className="publication-number">0{index + 1}</span><div><div className="meta"><span>{publication.area}</span><span>{publication.year}</span></div><h3>{publication.title}</h3><p>{publication.venue}</p></div><a href={publication.url ?? links.scholar} target="_blank" rel="noreferrer" aria-label={`View ${publication.title}`}><ArrowRight /></a></article>)}</div></div></section>

      <section className="award-band"><div className="container award-grid"><div className="award-icon"><Award /></div><div><span className="eyebrow light">Recognition</span><h2>Springer ICDMIS 2024 Best Paper Award</h2><p>“Prediction of Glioblastoma Using 3D-CNN” — recognized for its contribution to medical-image analysis and AI research.</p></div><a className="button light" href={links.award} target="_blank" rel="noreferrer">Award details <ArrowRight /></a></div></section>

      <section className="section warm"><div className="container"><div className="section-heading"><div><span className="eyebrow">Engineering</span><h2>Projects beyond the paper</h2></div><Link className="text-link" to="/projects">Explore projects <ArrowRight /></Link></div><div className="project-preview-grid">{projects.slice(0, 3).map((project, i) => <article className={`project-preview${project.featured ? " is-live" : ""}`} key={project.title}><div className="project-preview-image"><img src={project.image} alt={`${project.title} project preview`} loading="lazy" decoding="async" /><span>0{i + 1}</span>{project.featured && <b className="preview-live-badge"><i aria-hidden="true" /> Live</b>}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.stack.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>{project.liveUrl && <a className="preview-live-link" href={project.liveUrl} target="_blank" rel="noreferrer">View live project <ArrowUpRight /></a>}</article>)}</div></div></section>

      <section className="section capability-section"><div className="container capability-grid"><div><span className="eyebrow">Core capabilities</span><h2>From research question to working system.</h2><p>I combine academic methodology with practical engineering to produce work that is measurable, reproducible, and useful.</p></div><div className="capability-list"><div><Microscope /><span><strong>Research design</strong>Literature review, experimentation, and rigorous evaluation</span></div><div><BrainCircuit /><span><strong>AI development</strong>Deep learning, computer vision, and explainable models</span></div><div><Database /><span><strong>Data products</strong>Analytics workflows, APIs, dashboards, and deployment</span></div></div></div></section>
    </div>
  );
}
