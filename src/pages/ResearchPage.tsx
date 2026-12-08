import DatasetFeature from "../components/DatasetFeature";
import { Activity, BrainCircuit, Database, FlaskConical, ScanSearch, Sprout } from "lucide-react";
import { Link } from "../components/PortfolioLink";
import PageHero from "../components/PageHero";
import { publications } from "../data/portfolio";

const areas = [
  { icon: BrainCircuit, title: "Medical AI", image: "/research-medical-ai.jpg", text: "Deep learning for medical imaging, tumour analysis, and clinically meaningful decision-support concepts." },
  { icon: ScanSearch, title: "Computer Vision", image: "/research-computer-vision.jpg", text: "CNNs, transfer learning, classification, and image-processing pipelines for complex visual datasets." },
  { icon: Sprout, title: "AI for Agriculture", image: "/Rectangle29.png", text: "Accessible crop-disease detection systems designed to support precision agriculture and food resilience." },
  { icon: Database, title: "Predictive Data Science", image: "/research-data-science.jpg", text: "Model comparison, forecasting, survey research, and evidence-based analytics for real-world questions." },
];

export default function ResearchPage() {
  return <>
    <PageHero eyebrow="Research portfolio" title="AI research grounded in real-world impact." description="My research explores how machine learning can become more accurate, explainable, efficient, and useful across health, agriculture, education, and environmental applications." />
    <DatasetFeature detailed />
    <section className="section cream"><div className="container"><div className="section-heading"><div><span className="eyebrow">Research areas</span><h2>Interdisciplinary by design</h2></div></div><div className="research-area-grid">{areas.map(({ icon: Icon, ...area }) => <article key={area.title}><img src={area.image} alt={`${area.title} research area`} sizes="(max-width: 980px) 100vw, 280px" loading="lazy" decoding="async" /><div><Icon /><h3>{area.title}</h3><p>{area.text}</p></div></article>)}</div></div></section>
    <section className="section"><div className="container two-column"><div className="sticky-copy"><span className="eyebrow">Current activities</span><h2>What I am investigating now</h2><p>My current work connects medical platforms, intelligent workflows, and careful model evaluation.</p></div><div className="numbered-list"><article><span>01</span><div><h3>AI-assisted healthcare workflows</h3><p>Exploring responsible ways to connect prescription management, health data, and assistive intelligence without losing human oversight.</p></div></article><article><span>02</span><div><h3>Robust disease classification</h3><p>Comparing custom CNNs and transfer-learning architectures for medical and agricultural image datasets.</p></div></article><article><span>03</span><div><h3>Efficient & sustainable models</h3><p>Reviewing energy-aware training and inference approaches that reduce computational cost while maintaining useful performance.</p></div></article></div></div></section>
    <section className="method-band"><div className="container"><span className="eyebrow light">Methodology</span><h2>A reproducible path from question to contribution.</h2><div className="method-steps"><div><FlaskConical /><strong>01 · Frame</strong><p>Define the problem, scope, hypothesis, and ethical constraints.</p></div><div><Database /><strong>02 · Prepare</strong><p>Curate data, analyze quality, and design robust preprocessing.</p></div><div><BrainCircuit /><strong>03 · Model</strong><p>Build baselines, train models, and tune within a fair protocol.</p></div><div><Activity /><strong>04 · Evaluate</strong><p>Compare metrics, examine errors, and communicate limitations.</p></div></div></div></section>
    <section className="section warm"><div className="container contribution-grid"><div><span className="eyebrow">Research contributions</span><h2>Work that moves from evidence to application.</h2></div><div><p><strong>Published scholarship</strong>{publications.length} listed research publications across IEEE, Springer, and indexed academic venues.</p><p><strong>Award-winning medical AI</strong>Best Paper recognition for 3D-CNN work on glioblastoma prediction.</p><p><strong>Applied engineering</strong>Research concepts translated into full-stack prototypes and usable interfaces.</p><Link className="button primary" to="/publications">Browse publications</Link></div></div></section>
  </>;
}
