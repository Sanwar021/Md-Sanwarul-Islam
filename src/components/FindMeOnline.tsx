import { ArrowUpRight, BriefcaseBusiness, CodeXml, Globe, GraduationCap, Mail } from "lucide-react";
import { officialProfiles, profile, type OfficialProfile } from "../data/portfolio";

function ResearchGateGlyph() {
  return (
    <svg className="researchgate-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5.2 3.6h6.1c3.6 0 5.8 1.9 5.8 5 0 2.1-1.1 3.8-3.1 4.6l3.8 7.2h-3.7l-3.3-6.6H8.5v6.6H5.2V3.6Zm3.3 2.8V11h2.6c1.8 0 2.7-.8 2.7-2.3 0-1.5-.9-2.3-2.7-2.3H8.5Z"
        fill="currentColor"
      />
      <circle cx="19.2" cy="5" r="2.15" fill="currentColor" />
    </svg>
  );
}

function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.4" cy="6.7" r="1.15" fill="currentColor" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M13.7 21v-8h2.8l.42-3.15H13.7V7.84c0-.91.26-1.53 1.62-1.53H17V3.5c-.29-.04-1.29-.12-2.46-.12-2.44 0-4.11 1.48-4.11 4.22v2.25H7.67V13h2.76v8h3.27Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PlatformIcon({ id }: { id: OfficialProfile["id"] }) {
  switch (id) {
    case "website":
      return <Globe aria-hidden="true" />;
    case "scholar":
      return <GraduationCap aria-hidden="true" />;
    case "github":
      return <CodeXml aria-hidden="true" />;
    case "researchgate":
      return <ResearchGateGlyph />;
    case "linkedin":
      return <BriefcaseBusiness aria-hidden="true" />;
    case "instagram":
      return <InstagramGlyph />;
    case "facebook":
      return <FacebookGlyph />;
  }
}

type Props = {
  tone?: "cream" | "white";
  showDirectEmail?: boolean;
};

export default function FindMeOnline({ tone = "white", showDirectEmail = false }: Props) {
  return (
    <section
      id="official-profiles"
      className={tone === "cream" ? "section cream find-me-section" : "section find-me-section"}
      aria-labelledby="official-profiles-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Verified online identity</span>
            <h2 id="official-profiles-title">Official Social &amp; Professional Profiles</h2>
          </div>
          <p className="find-me-lead">
            Official accounts of <strong>{profile.name}</strong> ({profile.alternateName[0]} · {profile.alternateName[1]}) — Software Engineer, AI/ML Engineer &amp; Researcher from Bangladesh, including official Facebook and Instagram profiles.
          </p>
        </div>

        <div className="find-me-grid">
          {officialProfiles.map((item) => (
            <a
              key={item.id}
              className={`find-me-card social-${item.id}`}
              href={item.url}
              target={item.isExternal ? "_blank" : undefined}
              rel={item.isExternal ? "noopener noreferrer" : undefined}
              aria-label={item.ariaLabel}
            >
              <div className="find-me-card-top">
                <span className="find-me-icon">
                  <PlatformIcon id={item.id} />
                </span>
                <span className="find-me-handle">{item.handle}</span>
                <ArrowUpRight className="find-me-arrow" aria-hidden="true" />
              </div>
              <h3>{item.platform}</h3>
              <p>{item.description}</p>
              <code className="find-me-url">{item.url}</code>
            </a>
          ))}
        </div>

        {showDirectEmail && (
          <div className="find-me-email-bar">
            <span>
              <Mail aria-hidden="true" />
              Direct academic &amp; engineering contact
            </span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        )}
      </div>
    </section>
  );
}
