import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Code2,
  CodeXml,
  Database,
  ExternalLink,
  GraduationCap,
  Microscope,
  Pause,
  Play,
  ScanSearch,
  Sprout,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import FindMeOnline from "../components/FindMeOnline";
import { Link } from "../components/PortfolioLink";
import Chatbot from "../components/Chatbot";
import SoftwareEngineeringSection from "../components/SoftwareEngineeringSection";
import { links, profile, projects, publications } from "../data/portfolio";

const email = profile.email;
const featuredRepoNames = new Set(["LitchiHybridNet", "MindMate · Research Edition", "AI Office", "Academic Portfolio"]);
const selectedAboutProjects = projects.filter((project) => Boolean(project.github) && featuredRepoNames.has(project.title));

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
    title: "ICDMIS 2024 Best Paper Award",
    organization: "East West University · Springer ICDMIS",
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
  { icon: BrainCircuit, title: "Green ML & Sustainable Computing", text: "Energy-aware Green Machine Learning, efficient inference, and responsible AI systems." },
  { icon: Database, title: "Artificial Intelligence & ML", text: "Machine learning, data preparation, forecasting, and evidence-led predictive analytics." },
  { icon: Microscope, title: "Medical AI", text: "Volumetric medical-image analysis and assistive workflows for accessible healthcare." },
  { icon: ScanSearch, title: "Computer Vision", text: "CNN and transfer-learning systems for visual classification and interpretation." },
  { icon: Sprout, title: "AI for Agriculture", text: "Early crop-disease detection and data-driven support for precision agriculture." },
];

const strengths = [
  ["Software & Frontend Engineering", 90],
  ["Machine Learning & AI", 90],
  ["Deep Learning · Computer Vision", 86],
  ["Python, Go & Full-Stack Data", 88],
] as const;

const skillGroups = [
  { title: "Frontend & Web Development", icon: CodeXml, skills: ["JavaScript", "TypeScript", "React", "Next.js", "Vite", "Astro", "Responsive UI"] },
  { title: "Backend & Systems Engineering", icon: Database, skills: ["Go (Chi)", "Node.js", "PostgreSQL", "Firebase", "REST APIs", "Git / GitHub"] },
  { title: "Machine Learning & AI", icon: BrainCircuit, skills: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "CNN", "3D CNN", "OpenCV"] },
  { title: "Data Science & Analytics", icon: Code2, skills: ["Pandas", "NumPy", "Matplotlib", "Data preprocessing", "Model evaluation"] },
  { title: "Research Practice", icon: BookOpen, skills: ["Experimental design", "Comparative analysis", "IEEE LaTeX", "Academic publishing"] },
];

const highlights = [
  { value: String(projects.length), label: "Portfolio projects", detail: "Across AI research, healthcare platforms, and applied full-stack software." },
  { value: "01", label: "Best Paper Award", detail: "Springer ICDMIS 2024 recognition for medical-AI research." },
  { value: String(publications.length), label: "Listed publications", detail: "Peer-reviewed works indexed across IEEE and Springer proceedings." },
  { value: "3+", label: "Years of research", detail: "Building AI and machine-learning solutions since 2022." },
];

const graduationChapters = [
  {
    number: "01",
    title: "A beginning unlike any other",
    paragraphs: [
      "I began my university journey during the COVID-19 pandemic, when every class, group project, and new friendship started through a screen. I arrived uncertain about what to do or where the road would lead, but that unfamiliar beginning became the start of something truly special.",
      "Slowly, online introductions became genuine friendships. A small group of us stayed together through the years, built a lasting bond, and helped one another through every challenge. I remain deeply grateful for their constant support.",
    ],
  },
  {
    number: "02",
    title: "Finding my way forward",
    paragraphs: [
      "The early years were demanding. I struggled to understand how to study effectively, manage everything, and move closer to my ambitions. After a long period of uncertainty, I found my rhythm in my third year.",
      "That was my turning point. I began taking ownership of my path, managing challenges independently, and finally seeing the results of consistent hard work. The experience taught me that progress is rarely immediate, but perseverance can transform uncertainty into direction.",
    ],
  },
  {
    number: "03",
    title: "Leadership, service & community",
    paragraphs: [
      "University life became especially meaningful through student clubs. I started as an online member of the Programming Club, later served the English Club as Treasurer and Sub-Executive, and then found a new creative and leadership journey in the Telecommunications Club.",
      "I joined the Telecommunications Club as a photographer, advanced to Sub-Executive in Event Management, and later became Event Coordinator of the 16th Executive Panel. The certificates and awards were meaningful, but the people, lessons, and shared memories remain the most valuable part of that journey.",
    ],
  },
];

const convocationMoments = [
  {
    image: "/convocation-2026.jpg",
    alt: "Md Sanwarul Islam at his 2026 East West University convocation holding his degree certificate",
    eyebrow: "Convocation · 2026",
    title: "A milestone earned at East West University.",
    caption: "In 2026, I proudly celebrated my convocation at East West University—the joyful culmination of an undergraduate journey shaped by persistence, growth, and gratitude.",
  },
  {
    image: "/convocation-friends.jpg",
    alt: "Md Sanwarul Islam with two close friends from his East West University journey",
    eyebrow: "Friendship · EWU",
    title: "The friends who always stood beside me.",
    caption: "Through every challenge and celebration of university life, these two friends remained by my side. Their friendship made my EWU journey stronger, warmer, and truly unforgettable.",
  },
  {
    image: "/convocation-mother.jpg",
    alt: "Md Sanwarul Islam's mother lovingly placing his graduation cap on his head",
    eyebrow: "A mother’s blessing",
    title: "The proudest hands placed the cap.",
    caption: "With happiness in her eyes, my mother placed the graduation cap on my head—a quiet, beautiful moment filled with her love, prayers, sacrifice, and pride.",
  },
  {
    image: "/graduation-gallery-img_8446.jpg",
    alt: "Md Sanwarul Islam playfully holding his graduation cap in front of his face",
    eyebrow: "Portrait · Playful spirit",
    title: "The graduate behind the cap.",
    caption: "A playful pause in the middle of a meaningful day—one eye on the camera, the cap in hand, and a future full of possibilities waiting just beyond the frame.",
  },
  {
    image: "/graduation-gallery-img_9359.jpg",
    alt: "Md Sanwarul Islam wearing his East West University graduation gown against a blue backdrop",
    eyebrow: "Portrait · Quiet pride",
    title: "Stepping into the moment with gratitude.",
    caption: "Wearing the EWU gown carried the weight of every demanding semester and every lesson learned—a simple portrait of a milestone earned with patience and persistence.",
  },
  {
    image: "/graduation-gallery-img_9360.jpg",
    alt: "Md Sanwarul Islam in his graduation gown looking thoughtfully away from the camera",
    eyebrow: "Portrait · Reflection",
    title: "A calm frame before the celebration.",
    caption: "Between the excitement and photographs came a quiet moment to reflect on how far the journey had come and how much remained possible ahead.",
  },
  {
    image: "/graduation-gallery-img_9362.jpg",
    alt: "Profile portrait of Md Sanwarul Islam in his graduation gown against a blue backdrop",
    eyebrow: "Portrait · Looking ahead",
    title: "Turning toward the next chapter.",
    caption: "Graduation closes one chapter, but it also asks where the next path will lead. This moment holds that sense of direction, ambition, and readiness for what comes next.",
  },
  {
    image: "/graduation-gallery-img_9388.jpg",
    alt: "Md Sanwarul Islam in cap and graduation gown standing against the brick architecture of East West University",
    eyebrow: "Campus · Final chapter",
    title: "Among the walls that shaped the journey.",
    caption: "The familiar brickwork of campus became the backdrop to a final student portrait—a place connected to years of learning, challenges, friendships, and unforgettable memories.",
  },
  {
    image: "/graduation-gallery-img_9464.jpg",
    alt: "Md Sanwarul Islam posing in his graduation gown with the EWU emblem visible",
    eyebrow: "Portrait · Earned moment",
    title: "Wearing the achievement with pride.",
    caption: "The graduation gown and EWU emblem represent more than a ceremony; they carry the discipline, resilience, and personal growth that made this day possible.",
  },
  {
    image: "/graduation-gallery-img_9502.jpg",
    alt: "Md Sanwarul Islam standing thoughtfully beside a sunlit brick wall in his graduation gown",
    eyebrow: "Campus · In reflection",
    title: "A pause between the memories.",
    caption: "In the warm campus light, this quiet portrait captures a reflective pause—looking back with gratitude while preparing to move confidently forward.",
  },
  {
    image: "/graduation-gallery-img_9528.jpg",
    alt: "Md Sanwarul Islam in graduation cap, gown, and sunglasses standing in a sunlit East West University corridor",
    eyebrow: "Campus · Celebration",
    title: "Walking proudly through a familiar place.",
    caption: "A confident graduation-day portrait in the corridors of EWU, where ordinary university spaces became part of an extraordinary personal milestone.",
  },
  {
    image: "/graduation-gallery-img_9538.jpg",
    alt: "Md Sanwarul Islam holding his graduation cap outdoors on the East West University campus",
    eyebrow: "Campus · Achievement",
    title: "Holding close what the journey represents.",
    caption: "With the graduation cap held close, this portrait honors the effort behind the achievement and the memories that will always remain connected to East West University.",
  },
  {
    image: "/graduation-gallery-img_9558.jpg",
    alt: "Md Sanwarul Islam wearing sunglasses and holding his graduation cap in a sunlit campus corridor",
    eyebrow: "Campus · New beginning",
    title: "Standing in the light of what comes next.",
    caption: "Sunlight, confidence, and a graduation cap in hand—an image of accomplishment that also feels like the first frame of a new professional journey.",
  },
  {
    image: "/graduation-gallery-img_9463-2.jpg",
    alt: "Md Sanwarul Islam seated in his graduation gown beside flowers, his cap, and an East West University bag",
    eyebrow: "Details · A day remembered",
    title: "Flowers, sunlight, and a chapter completed.",
    caption: "A quiet scene of graduation-day details: flowers, the cap, the EWU name, and the afternoon light coming together in one warm memory of a journey completed.",
  },
];

const clubMoments = [
  {
    image: "/club-journey-event-coordinator.jpg",
    alt: "East West University Telecommunications Club 16th Executive Panel event coordinator poster for Md Sanwarul Islam",
    eyebrow: "EWUTC - 16th Panel",
    title: "From passion to responsibility.",
    caption: "My club journey began in 2021 and grew into one of the most defining parts of my university life. From the first steps of participation to representing the 16th Executive Panel as Event Coordinator, this journey taught me leadership, teamwork, and accountability.",
  },
  {
    image: "/club-journey-team-energy.jpg",
    alt: "Md Sanwarul Islam celebrating with East West University Telecommunications Club teammates",
    eyebrow: "Team spirit",
    title: "The energy that made every event possible.",
    caption: "Behind every successful club event was a team full of energy, pressure, laughter, and late-night effort. These moments remind me how powerful a committed group can be when everyone works for the same goal.",
  },
  {
    image: "/club-journey-ewutc-family.jpg",
    alt: "East West University Telecommunications Club members gathered together at an event",
    eyebrow: "Club family",
    title: "A community that became family.",
    caption: "The Telecommunications Club gave me more than roles and certificates. It gave me people, memories, confidence, and a place where I learned how to serve a community with sincerity.",
  },
  {
    image: "/club-journey-event-moments.jpg",
    alt: "Md Sanwarul Islam standing with fellow East West University Telecommunications Club event members",
    eyebrow: "Event leadership",
    title: "Growing through every responsibility.",
    caption: "I first received the role of Photography Associate Executive, then continued growing through event management until becoming Event Coordinator. Each responsibility shaped my confidence and helped me become more professional.",
  },
];

export default function AboutPage() {
  const [activeMoment, setActiveMoment] = useState(0);
  const [activeClubMoment, setActiveClubMoment] = useState(0);
  const [pausedMoment, setPausedMoment] = useState(false);
  const [pausedClub, setPausedClub] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || pausedMoment) return;
    const timer = window.setInterval(() => setActiveMoment((current) => (current + 1) % convocationMoments.length), 5500);
    return () => window.clearInterval(timer);
  }, [activeMoment, pausedMoment, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || pausedClub) return;
    const timer = window.setInterval(() => setActiveClubMoment((current) => (current + 1) % clubMoments.length), 5200);
    return () => window.clearInterval(timer);
  }, [activeClubMoment, pausedClub, prefersReducedMotion]);

  const showPreviousMoment = () => setActiveMoment((current) => (current - 1 + convocationMoments.length) % convocationMoments.length);
  const showNextMoment = () => setActiveMoment((current) => (current + 1) % convocationMoments.length);
  const showPreviousClubMoment = () => setActiveClubMoment((current) => (current - 1 + clubMoments.length) % clubMoments.length);
  const showNextClubMoment = () => setActiveClubMoment((current) => (current + 1) % clubMoments.length);

  return (
    <div className="about-page">
      <section className="about-profile-hero">
        <div className="container about-profile-grid">
          <div className="about-profile-visual reveal delay-1">
            <div className="about-profile-frame"><img src="/graduation-gallery-img_9464.jpg" alt="Md. Sanwarul Islam at East West University — Software Engineer, AI/ML Engineer and Researcher" width="1350" height="1800" sizes="(max-width: 820px) 88vw, (max-width: 1120px) 360px, 440px" loading="eager" decoding="async" /></div>
          </div>
          <div className="about-profile-copy reveal">
            <span className="eyebrow light">Software Engineer · AI/ML Engineer · Researcher · East West University</span>
            <h1>{profile.name}</h1>
            <p className="identity-aka">{profile.akaText}</p>
            <p className="about-hero-role">{profile.headline}</p>
            <div className="about-hero-bio">
              {profile.bioParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="about-hero-socials">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer"><img src="/Rectangle9.png" alt="" /><span>LinkedIn</span></a>
              <a href={links.github} target="_blank" rel="noopener noreferrer"><img src="/Rectangle10.png" alt="" /><span>GitHub</span></a>
              <a href={links.scholar} target="_blank" rel="noopener noreferrer"><img src="/Rectangle8.png" alt="" /><span>Scholar</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="about-metrics" aria-label="Professional highlights">
        <div className="container about-metrics-grid">
          <div><strong>{projects.length}</strong><span>Software &amp; AI projects</span></div>
          <div><strong>1</strong><span>ICDMIS 2024 Best Paper</span></div>
          <div><strong>3+</strong><span>Years building &amp; research</span></div>
          <div><strong>{publications.length}</strong><span>Listed publications</span></div>
        </div>
      </section>

      <SoftwareEngineeringSection tone="white" />

      <section className="section cream about-journey-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">Career &amp; education timeline</span><h2>Experience, education &amp; milestones</h2></div><p className="about-heading-note">Production software engineering in Bangladesh alongside East West University CSE credentials and peer-reviewed AI research.</p></div>
          <div className="about-journey">
            {milestones.map(({ icon: Icon, ...item }) => (
              <article className="about-journey-item" key={`${item.period}-${item.title}`}>
                <time>{item.period}</time><span className="about-journey-icon"><Icon /></span>
                <div><h3>{item.title}</h3><p className="about-organization">{item.organization}</p><p>{item.description}</p>{item.link && <a href={item.link} target="_blank" rel="noopener noreferrer">View organization <ExternalLink /></a>}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-story-section">
        <div className="container about-story-grid">
          <div className="about-section-intro">
            <span className="eyebrow">Who I am</span>
            <h2>Software engineering. Research rigor.</h2>
            <img
              className="about-story-portrait"
              src="/sanwar-about-portrait.webp"
              alt="Md. Sanwarul Islam standing in front of a painted tropical mural"
              width={840}
              height={980}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about-story-copy">
            <p className="about-story-lead">I am Md. Sanwarul Islam (also known professionally as Sanwar Islam and Sanwarul Islam), a Bangladesh-based Software Engineer, AI/ML Engineer, and researcher educated in Computer Science and Engineering at East West University.</p>
            <p>In software engineering, I build full-stack web applications and frontend systems with React, TypeScript, Next.js, Astro, Go, PostgreSQL, and Firebase—serving as a Software Engineer at Fame IT Networks LTD and previously as a Full-Stack Developer at Softvence, including work across Upasham Plus healthcare workflows and production web platforms.</p>
            <p>In AI and machine learning research, my work spans computer vision, medical AI, green machine learning, and sustainable computing, producing {publications.length} listed Springer and IEEE publications and the <a href={links.award} target="_blank" rel="noopener noreferrer">ICDMIS 2024 Best Paper Award at East West University</a> for our Springer 3D-CNN glioblastoma prediction study.</p>
            <div className="about-values">
              <div><strong>01</strong><span><b>Evidence first</b> Decisions grounded in reproducible analysis.</span></div>
              <div><strong>02</strong><span><b>Human impact</b> Technology designed around real needs.</span></div>
              <div><strong>03</strong><span><b>Continuous growth</b> Research, reflection, and better implementation.</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section graduation-story" aria-labelledby="graduation-story-title">
        <div className="container">
          <div className="graduation-story-heading reveal">
            <div>
              <span className="eyebrow">A defining chapter</span>
              <h2 id="graduation-story-title">From uncertainty<br />to achievement.</h2>
            </div>
            <p>First of all, Alhamdulillah for everything. I have successfully completed my undergraduate journey at East West University, earning a Bachelor of Science in Computer Science and Engineering.</p>
          </div>

          <div className="graduation-feature reveal delay-1">
            <figure className="graduation-photo">
              <img src="/graduation-east-west-university.jpg" alt="Md Sanwarul Islam receiving his graduation certificate at East West University" sizes="(max-width: 820px) 100vw, 720px" loading="lazy" decoding="async" />
              <figcaption><span>East West University</span><strong>B.Sc. in Computer Science &amp; Engineering</strong></figcaption>
            </figure>
            <div className="graduation-quote">
              <span className="graduation-quote-mark" aria-hidden="true">&ldquo;</span>
              <blockquote>I am leaving this university with a lifetime of memories, and a part of me will always belong to this place.</blockquote>
              <div><span>2021 — 2025</span><strong>Undergraduate journey</strong></div>
            </div>
          </div>

          <div className="graduation-narrative">
            <aside className="graduation-index">
              <span className="eyebrow">The journey</span>
              <p>Four years shaped by resilience, friendship, service, and gratitude.</p>
              <div className="graduation-index-stats">
                <div><strong>03</strong><span>Student clubs</span></div>
                <div><strong>02</strong><span>National events</span></div>
                <div><strong>16th</strong><span>Executive panel</span></div>
              </div>
            </aside>
            <div className="graduation-chapters">
              {graduationChapters.map((chapter) => (
                <article key={chapter.number}>
                  <span>{chapter.number}</span>
                  <div><h3>{chapter.title}</h3>{chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
                </article>
              ))}
            </div>
          </div>

          <div className="graduation-event-grid">
            <article>
              <span className="graduation-card-kicker">Major event · 01</span>
              <h3>National Entrepreneur Summit</h3>
              <time dateTime="2023-12-10">10 December 2023</time>
            </article>
            <article>
              <span className="graduation-card-kicker">Major event · 02</span>
              <h3>National Telco Warfare</h3>
              <time dateTime="2024-12-23">23 December 2024</time>
            </article>
            <div className="graduation-event-note">
              <Award aria-hidden="true" />
              <p>Two landmark events delivered successfully with a team I will always be proud of.</p>
            </div>
          </div>

          <div className={`convocation-carousel${pausedMoment || prefersReducedMotion ? " is-paused" : ""}`} aria-roledescription="carousel" aria-label="Convocation memories">
            <div className="convocation-carousel-stage">
              {convocationMoments.map((moment, index) => (
                <article className={`convocation-slide${index === activeMoment ? " active" : ""}`} key={moment.image} aria-hidden={index !== activeMoment}>
                  <div className="convocation-slide-media">
                    <img className="convocation-slide-backdrop" src={moment.image} alt="" aria-hidden="true" sizes="(max-width: 820px) 100vw, 620px" loading="lazy" decoding="async" />
                    <img className="convocation-slide-image" src={moment.image} alt={moment.alt} sizes="(max-width: 820px) 100vw, 620px" loading={index === 0 ? "eager" : "lazy"} decoding="async" />
                  </div>
                  <div className="convocation-slide-copy">
                    <span className="convocation-slide-number">{String(index + 1).padStart(2, "0")} / {String(convocationMoments.length).padStart(2, "0")}</span>
                    <div>
                      <span className="eyebrow light">{moment.eyebrow}</span>
                      <h3>{moment.title}</h3>
                      <p>{moment.caption}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="convocation-carousel-controls">
              <div className="convocation-carousel-dots" aria-label="Choose a convocation memory">
                {convocationMoments.map((moment, index) => (
                  <button className={index === activeMoment ? "active" : ""} type="button" key={moment.image} onClick={() => setActiveMoment(index)} aria-label={`Show slide ${index + 1}: ${moment.title}`} aria-current={index === activeMoment ? "true" : undefined}><span /></button>
                ))}
              </div>
              <div className="convocation-carousel-arrows">
                <button type="button" onClick={() => setPausedMoment((p) => !p)} aria-pressed={pausedMoment} aria-label={pausedMoment ? "Resume convocation slideshow" : "Pause convocation slideshow"}>{pausedMoment ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</button>
                <button type="button" onClick={showPreviousMoment} aria-label="Show previous convocation memory"><ChevronLeft aria-hidden="true" /></button>
                <button type="button" onClick={showNextMoment} aria-label="Show next convocation memory"><ChevronRight aria-hidden="true" /></button>
              </div>
            </div>
          </div>

          <div className="graduation-gratitude">
            <div className="graduation-gratitude-title">
              <span className="eyebrow light">With gratitude</span>
              <h2>To those who showed me the way.</h2>
            </div>
            <div className="graduation-gratitude-copy">
              <p>I am especially thankful to <strong>Dr. Raihan Ul Islam</strong>, <strong>Dr. Mohammad Manzurul Alam</strong>, and <strong>Dr. Ahmed Wasif Reza</strong> for their kindness, support, and guidance. Their teaching, knowledge, and experience inspired me and helped me find the right path toward better results.</p>
              <p>To every teacher and friend who stood beside me: thank you. I hope the bonds we built will continue far beyond university. If I made mistakes along the way, knowingly or unknowingly, I sincerely ask for forgiveness and wish everyone a happy and successful life.</p>
              <div className="graduation-signoff"><span>Forever grateful.</span><strong>Thank you, EWU.</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section id="ai-ml-expertise" className="section about-research-section" aria-labelledby="ai-ml-expertise-title">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">B · AI/ML engineering &amp; research</span><h2 id="ai-ml-expertise-title">Artificial intelligence, vision &amp; green ML</h2></div><Link className="text-link" to="/research">Research portfolio <ArrowRight /></Link></div>
          <div className="about-interest-grid">
            {researchInterests.map(({ icon: Icon, ...interest }, index) => <article key={interest.title}><span className="about-interest-number">0{index + 1}</span><Icon /><h3>{interest.title}</h3><p>{interest.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section about-skills-section">
        <div className="container">
          <div className="about-skills-heading"><div><span className="eyebrow light">Technical expertise</span><h2>Tools for production software and AI research.</h2><p>A balanced engineering stack spanning TypeScript, React, Next.js, Go, and PostgreSQL alongside machine learning and peer-reviewed research practice.</p></div><div className="about-strengths">{strengths.map(([name, value]) => <div key={name}><span><b>{name}</b><em>{value}%</em></span><div role="progressbar" aria-label={name} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${value}%` }} /></div></div>)}</div></div>
          <div className="about-skill-groups">{skillGroups.map(({ icon: Icon, ...group }) => <article key={group.title}><Icon /><h3>{group.title}</h3><div>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div>
        </div>
      </section>

      <section id="research-publications" className="section cream about-selected-pubs" aria-labelledby="about-selected-pubs-title">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">C · Research &amp; academic publications</span><h2 id="about-selected-pubs-title">Peer-reviewed publications</h2></div>
            <Link className="text-link" to="/publications">All {publications.length} publications <ArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="about-selected-grid">
            {[publications[8], publications[5], publications[6], publications[0]].map((pub) => (
              <article className="about-selected-card" key={pub.title}>
                <div className="meta"><span>{pub.area}</span><span>{pub.year}</span><span>{pub.publisher}</span></div>
                <h3>{pub.title}</h3>
                <p>{pub.venue}</p>
                <div className="pub-actions">
                  <a href={pub.url ?? links.scholar} target="_blank" rel="noopener noreferrer">{pub.url ? "View publication" : "Google Scholar"} <ArrowUpRight aria-hidden="true" /></a>
                  {pub.doi && <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">DOI: {pub.doi} <ArrowUpRight aria-hidden="true" /></a>}
                  {pub.featured && <a href={links.award} target="_blank" rel="noopener noreferrer">EWU award notice <ArrowUpRight aria-hidden="true" /></a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="awards-achievements" className="section warm about-highlights-section" aria-labelledby="awards-achievements-title">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">D · Awards &amp; achievements</span><h2 id="awards-achievements-title">Recognition &amp; milestones</h2></div><a className="text-link" href={links.award} target="_blank" rel="noopener noreferrer">EWU award notice <ArrowUpRight aria-hidden="true" /></a></div>
          <div className="about-highlight-grid">{highlights.map((highlight) => <article key={highlight.label}><strong>{highlight.value}</strong><h3>{highlight.label}</h3><p>{highlight.detail}</p></article>)}</div>
        </div>
      </section>

      <section className="section about-selected-projects" aria-labelledby="about-selected-projects-title">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">Open-source repositories</span><h2 id="about-selected-projects-title">Selected engineering projects</h2></div>
            <Link className="text-link" to="/projects">All {projects.length} projects <ArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="about-selected-grid">
            {selectedAboutProjects.map((project) => (
              <article className="about-selected-card about-project-card" key={project.title}>
                <div className="meta">{project.categories.map((cat) => <span key={cat}>{cat}</span>)}<span>{project.stack[0]}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="pub-actions">
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub repository <CodeXml aria-hidden="true" /></a>}
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live website <ArrowUpRight aria-hidden="true" /></a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-goal-band"><div className="container about-goal-grid"><div><span className="eyebrow light">Looking ahead</span><h2>Research that earns trust. Technology that improves lives.</h2></div><div><p>I aim to deepen my work in responsible AI, medical intelligence, and data science while collaborating with researchers and engineering teams on meaningful, high-impact problems.</p><a className="button light" href={`mailto:${email}`}>Start a conversation <ArrowRight /></a></div></div></section>

      <section className="section club-journey-section" aria-labelledby="club-journey-title">
        <div className="container">
          <div className="club-journey-header">
            <div>
              <span className="eyebrow">Club journey</span>
              <h2 id="club-journey-title">A chapter of leadership, teamwork & memories.</h2>
            </div>
            <div className="club-journey-story">
              <p>My club journey started in 2021, and it became one of the most meaningful parts of my university life. I began with a passion for photography, first earning the role of Photography Associate Executive, where I learned to observe events closely, capture moments, and support the team from behind the lens.</p>
              <p>Later, I moved deeper into event management and grew into the role of Event Coordinator. That journey taught me how to manage pressure, communicate with people, lead with responsibility, and work with a team toward something bigger than myself.</p>
            </div>
          </div>

          <div className={`club-journey-carousel${pausedClub || prefersReducedMotion ? " is-paused" : ""}`} aria-roledescription="carousel" aria-label="Club journey memories">
            <div className="club-journey-stage">
              {clubMoments.map((moment, index) => (
                <article className={`club-journey-slide${index === activeClubMoment ? " active" : ""}`} key={moment.image} aria-hidden={index !== activeClubMoment}>
                  <div className="club-journey-media">
                    <img src={moment.image} alt={moment.alt} sizes="(max-width: 820px) 100vw, 680px" loading={index === 0 ? "eager" : "lazy"} decoding="async" />
                  </div>
                  <div className="club-journey-copy">
                    <span className="club-journey-count">{String(index + 1).padStart(2, "0")} / {String(clubMoments.length).padStart(2, "0")}</span>
                    <div>
                      <span className="eyebrow light">{moment.eyebrow}</span>
                      <h3>{moment.title}</h3>
                      <p>{moment.caption}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="club-journey-controls">
              <div className="club-journey-dots" aria-label="Choose a club memory">
                {clubMoments.map((moment, index) => (
                  <button className={index === activeClubMoment ? "active" : ""} type="button" key={moment.image} onClick={() => setActiveClubMoment(index)} aria-label={`Show club memory ${index + 1}: ${moment.title}`} aria-current={index === activeClubMoment ? "true" : undefined}><span /></button>
                ))}
              </div>
              <div className="club-journey-arrows">
                <button type="button" onClick={() => setPausedClub((p) => !p)} aria-pressed={pausedClub} aria-label={pausedClub ? "Resume club slideshow" : "Pause club slideshow"}>{pausedClub ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</button>
                <button type="button" onClick={showPreviousClubMoment} aria-label="Show previous club memory"><ChevronLeft aria-hidden="true" /></button>
                <button type="button" onClick={showNextClubMoment} aria-label="Show next club memory"><ChevronRight aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FindMeOnline tone="cream" showDirectEmail />
      <Chatbot />
    </div>
  );
}
