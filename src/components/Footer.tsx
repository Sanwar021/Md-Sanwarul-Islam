import { ArrowUpRight, BriefcaseBusiness, CodeXml, Globe, GraduationCap } from "lucide-react";
import { Link } from "../components/PortfolioLink";
import { links, profile } from "../data/portfolio";

function ResearchGateIcon() {
  return <svg className="researchgate-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 3.6h6.1c3.6 0 5.8 1.9 5.8 5 0 2.1-1.1 3.8-3.1 4.6l3.8 7.2h-3.7l-3.3-6.6H8.5v6.6H5.2V3.6Zm3.3 2.8V11h2.6c1.8 0 2.7-.8 2.7-2.3 0-1.5-.9-2.3-2.7-2.3H8.5Z" fill="currentColor"/><circle cx="19.2" cy="5" r="2.15" fill="currentColor"/></svg>;
}

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.4" cy="6.7" r="1.15" fill="currentColor"/></svg>;
}

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.7 21v-8h2.8l.42-3.15H13.7V7.84c0-.91.26-1.53 1.62-1.53H17V3.5c-.29-.04-1.29-.12-2.46-.12-2.44 0-4.11 1.48-4.11 4.22v2.25H7.67V13h2.76v8h3.27Z" fill="currentColor"/></svg>;
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-intro"><span className="eyebrow light">Engineer. Research. Ship.</span><h2>Software engineering &amp; AI research built for real-world impact.</h2><p>Md. Sanwarul Islam (Sanwar Islam) — Software Engineer, AI/ML Engineer, and East West University CSE researcher open to engineering roles and academic collaborations.</p></div>
        <div><h3>Pages</h3><Link to="/">Home</Link><Link to="/about">About</Link><Link to="/research">Research</Link><Link to="/publications">Publications</Link><Link to="/projects">Projects</Link></div>
        <div className="footer-connect">
          <h3>Official Profiles</h3>
          <div className="footer-socials">
            <a className="social-website" href={links.portfolio} rel="me" aria-label="Personal Website — Official portfolio of Md. Sanwarul Islam"><span className="social-icon"><Globe aria-hidden="true" /></span><b>Website</b><ArrowUpRight className="social-arrow" aria-hidden="true" /></a>
            <a className="social-linkedin" href={links.linkedin} target="_blank" rel="me noopener noreferrer" aria-label="LinkedIn — Official profile of Md. Sanwarul Islam"><span className="social-icon"><BriefcaseBusiness aria-hidden="true" /></span><b>LinkedIn</b><ArrowUpRight className="social-arrow" aria-hidden="true" /></a>
            <a className="social-scholar" href={links.scholar} target="_blank" rel="me noopener noreferrer" aria-label="Google Scholar — Official academic profile of Md. Sanwarul Islam"><span className="social-icon"><GraduationCap aria-hidden="true" /></span><b>Scholar</b><ArrowUpRight className="social-arrow" aria-hidden="true" /></a>
            <a className="social-github" href={links.github} target="_blank" rel="me noopener noreferrer" aria-label="GitHub — Official @Sanwar021 repositories of Md. Sanwarul Islam"><span className="social-icon"><CodeXml aria-hidden="true" /></span><b>GitHub</b><ArrowUpRight className="social-arrow" aria-hidden="true" /></a>
            <a className="social-researchgate" href={links.researchgate} target="_blank" rel="me noopener noreferrer" aria-label="ResearchGate — Official research profile of Md. Sanwarul Islam"><span className="social-icon"><ResearchGateIcon /></span><b>ResearchGate</b><ArrowUpRight className="social-arrow" aria-hidden="true" /></a>
            <a className="social-instagram" href={links.instagram} target="_blank" rel="me noopener noreferrer" aria-label="Instagram — Official @mr.raw420_ profile of Md. Sanwarul Islam"><span className="social-icon"><InstagramIcon /></span><b>Instagram</b><ArrowUpRight className="social-arrow" aria-hidden="true" /></a>
            <a className="social-facebook" href={links.facebook} target="_blank" rel="me noopener noreferrer" aria-label="Facebook — Official sanwar.islam.2024 profile of Md. Sanwarul Islam"><span className="social-icon"><FacebookIcon /></span><b>Facebook</b><ArrowUpRight className="social-arrow" aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {profile.name} (Sanwar Islam)</span><a href={links.linkedin} target="_blank" rel="noopener noreferrer">Start a conversation <ArrowUpRight aria-hidden="true" /></a></div>
    </footer>
  );
}
