import {
  ArrowRight,
  Award,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  CodeXml,
  Database,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Microscope,
  ScanSearch,
  Sprout,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { links } from "../data/portfolio";

const email = "sanwarislam84193@gmail.com";

const milestones = [
  {
    period: "Feb 2026 — Present",
    icon: BriefcaseBusiness,
    title: "Software Engineer",
    organization: "Fame IT Networks LTD",
    description: "Building and maintaining scalable web applications and dependable software solutions for real-world business needs.",
    link: "https://famenetworks.net/",
  },
  {
    period: "Nov 2025 — Jan 2026",
    icon: Code2,
    title: "Full-Stack Developer",
    organization: "Softvence",
    description: "Developed full-stack web applications and collaborated across teams to deliver polished, production-focused software.",
    link: "https://softvence.agency/",
  },
  {
    period: "2024",
    icon: Award,
    title: "Springer ICDMIS Best Paper Award",
    organization: "International Conference on Data Mining and Information Security",
    description: "Co-authored the award-winning research “Prediction of Glioblastoma Using 3D-CNN.”",
    link: links.award,
  },
  {
    period: "2022 — Present",
    icon: BrainCircuit,
    title: "AI/ML Research & Development",
    organization: "Independent and collaborative research projects",
    description: "Developing machine-learning solutions for healthcare, agriculture, predictive analytics, and sustainable computing.",
  },
  {
    period: "2022 — 2025",
    icon: Users,
    title: "Event Coordinator",
    organization: "East West University Telecommunications Club",
    description: "Organized technology events, workshops, and seminars connecting students with professionals and research communities.",
    link: "https://clubs.ewubd.edu/ewutc",
  },
  {
    period: "2021 — 2025",
    icon: GraduationCap,
    title: "B.Sc. in Computer Science & Engineering",
    organization: "East West University · Dhaka, Bangladesh",
    description: "Built a strong foundation in artificial intelligence, machine learning, data science, and software engineering.",
  },
];

const researchInterests = [
  { icon: BrainCircuit, title: "Artificial Intelligence", text: "Responsible intelligent systems that translate research into practical tools." },
  { icon: Database, title: "Data Science", text: "Data preparation, statistical analysis, visualization, and evidence-led forecasting." },
  { icon: Microscope, title: "Medical AI", text: "Medical-image analysis and assistive workflows for accessible healthcare." },
  { icon: ScanSearch, title: "Computer Vision", text: "CNN and transfer-learning systems for visual classification and interpretation." },
  { icon: Sprout, title: "AI for Agriculture", text: "Early crop-disease detection and data-driven support for precision agriculture." },
];

const strengths = [
  ["Machine Learning & AI", 90],
  ["Python & Data Science", 88],
  ["Deep Learning · CNN", 85],
  ["Research & Analysis", 82],
] as const;

const skillGroups = [
  { title: "Programming languages", icon: Code2, skills: ["Python", "JavaScript", "TypeScript", "Go", "C", "Java"] },
  { title: "Machine learning", icon: BrainCircuit, skills: ["TensorFlow", "Scikit-learn", "CNN", "3D CNN", "OpenCV", "Model evaluation"] },
  { title: "Data science", icon: Database, skills: ["Pandas", "NumPy", "Matplotlib", "Data preprocessing", "Statistical analysis", "PostgreSQL"] },
  { title: "Web technologies", icon: CodeXml, skills: ["React", "Node.js", "Vite", "REST APIs", "Full-stack development", "Responsive UI"] },
  { title: "Research practice", icon: BookOpen, skills: ["Literature review", "Experimental design", "Comparative analysis", "Research writing", "Academic publishing"] },
];

const highlights = [
  { value: "11", label: "Research projects", detail: "Across healthcare, agriculture, education, and forecasting." },
  { value: "01", label: "Best Paper Award", detail: "Springer ICDMIS 2024 recognition for medical-AI research." },
  { value: "IEEE", label: "Published researcher", detail: "Research contributions presented through recognized academic venues." },
  { value: "3+", label: "Years of research", detail: "Building AI and machine-learning solutions since 2022." },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-profile-hero">
        <div className="container about-profile-grid">
          <div className="about-profile-copy reveal">
            <span className="eyebrow light">Researcher · Developer · Data professional</span>
            <h1>Building intelligent systems with purpose.</h1>
            <p className="about-hero-lead">I&rsquo;m Md Sanwarul Islam, a software engineer and AI researcher connecting academic inquiry with practical technology across medical imaging, agriculture, and data-driven products.</p>
            <div className="about-hero-meta"><span><MapPin /> Dhaka, Bangladesh</span><span><BriefcaseBusiness /> Software Engineer</span></div>
            <div className="about-hero-actions">
              <Link className="button about-primary" to="/research">View research <ArrowRight /></Link>
              <Link className="button about-outline" to="/publications">Publications</Link>
              <Link className="button about-outline" to="/projects">Projects</Link>
              <a className="button about-contact" href={`mailto:${email}`}><Mail /> Contact me</a>
            </div>
          </div>
          <div className="about-profile-visual reveal delay-1">
            <div className="about-profile-frame"><img src="/Rectangle3.png" alt="Md Sanwarul Islam" loading="eager" decoding="async" /></div>
            <div className="about-availability"><span /> Open to research collaboration</div>
            <div className="about-image-note"><strong>AI / ML</strong><span>Research & engineering</span></div>
          </div>
        </div>
      </section>

      <section className="about-metrics" aria-label="Professional highlights">
        <div className="container about-metrics-grid">
          <div><strong>11</strong><span>Research projects</span></div>
          <div><strong>1</strong><span>Best paper award</span></div>
          <div><strong>3+</strong><span>Years in AI research</span></div>
          <div><strong>9</strong><span>Listed publications</span></div>
        </div>
      </section>

      <section className="section about-story-section">
        <div className="container about-story-grid">
          <div className="about-section-intro"><span className="eyebrow">Who I am</span><h2>Research thinking. Product mindset.</h2></div>
          <div className="about-story-copy">
            <p className="about-story-lead">I am a Computer Science and Engineering graduate from East West University with a deep interest in machine learning, medical AI, computer vision, and full-stack product development.</p>
            <p>My work began with research questions: how can intelligent models identify disease earlier, interpret complex images, or reveal useful patterns in data? That curiosity grew into award-winning academic work and practical engineering experience.</p>
            <p>Today, I bring those two perspectives together. I value careful experimentation, honest evaluation, clean implementation, and accessible user experiences. My long-term goal is to contribute to responsible AI research and build systems that create measurable social value.</p>
            <div className="about-values">
              <div><strong>01</strong><span><b>Evidence first</b> Decisions grounded in reproducible analysis.</span></div>
              <div><strong>02</strong><span><b>Human impact</b> Technology designed around real needs.</span></div>
              <div><strong>03</strong><span><b>Continuous growth</b> Research, reflection, and better implementation.</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cream about-journey-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">Professional journey</span><h2>Education, research & experience</h2></div><p className="about-heading-note">A path shaped by academic research, community leadership, and production software development.</p></div>
          <div className="about-journey">
            {milestones.map(({ icon: Icon, ...item }) => (
              <article className="about-journey-item" key={`${item.period}-${item.title}`}>
                <time>{item.period}</time><span className="about-journey-icon"><Icon /></span>
                <div><h3>{item.title}</h3><p className="about-organization">{item.organization}</p><p>{item.description}</p>{item.link && <a href={item.link} target="_blank" rel="noreferrer">View organization <ExternalLink /></a>}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-research-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">Research interests</span><h2>Questions worth investigating</h2></div><Link className="text-link" to="/research">Research portfolio <ArrowRight /></Link></div>
          <div className="about-interest-grid">
            {researchInterests.map(({ icon: Icon, ...interest }, index) => <article key={interest.title}><span className="about-interest-number">0{index + 1}</span><Icon /><h3>{interest.title}</h3><p>{interest.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section about-skills-section">
        <div className="container">
          <div className="about-skills-heading"><div><span className="eyebrow light">Technical expertise</span><h2>Tools for research and production.</h2><p>A balanced toolkit spanning model development, analytical workflows, software engineering, and academic communication.</p></div><div className="about-strengths">{strengths.map(([name, value]) => <div key={name}><span><b>{name}</b><em>{value}%</em></span><div role="progressbar" aria-label={name} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${value}%` }} /></div></div>)}</div></div>
          <div className="about-skill-groups">{skillGroups.map(({ icon: Icon, ...group }) => <article key={group.title}><Icon /><h3>{group.title}</h3><div>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div>
        </div>
      </section>

      <section className="section warm about-highlights-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">Achievements</span><h2>Selected highlights</h2></div><Link className="text-link" to="/publications">View publications <ArrowRight /></Link></div>
          <div className="about-highlight-grid">{highlights.map((highlight) => <article key={highlight.label}><strong>{highlight.value}</strong><h3>{highlight.label}</h3><p>{highlight.detail}</p></article>)}</div>
        </div>
      </section>

      <section className="about-goal-band"><div className="container about-goal-grid"><div><span className="eyebrow light">Looking ahead</span><h2>Research that earns trust. Technology that improves lives.</h2></div><div><p>I aim to deepen my work in responsible AI, medical intelligence, and data science while collaborating with researchers and engineering teams on meaningful, high-impact problems.</p><a className="button light" href={`mailto:${email}`}>Start a conversation <ArrowRight /></a></div></div></section>

      <section className="section about-connect-section">
        <div className="container"><div className="section-heading"><div><span className="eyebrow">Professional network</span><h2>Connect & collaborate</h2></div></div><div className="about-connect-grid">
          <a href={links.scholar} target="_blank" rel="noreferrer"><GraduationCap /><span><strong>Google Scholar</strong><small>Publications and academic profile</small></span><ExternalLink /></a>
          <a href={links.github} target="_blank" rel="noreferrer"><CodeXml /><span><strong>GitHub</strong><small>Code, experiments, and projects</small></span><ExternalLink /></a>
          <a href={links.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness /><span><strong>LinkedIn</strong><small>Professional experience and network</small></span><ExternalLink /></a>
          <a href={`mailto:${email}`}><Mail /><span><strong>Email</strong><small>{email}</small></span><ArrowRight /></a>
        </div></div>
      </section>
    </div>
  );
}
