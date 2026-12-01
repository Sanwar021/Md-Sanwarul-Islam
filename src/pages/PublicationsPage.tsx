import { ArrowUpRight, Award, BookOpen, GraduationCap } from "lucide-react";
import PageHero from "../components/PageHero";
import { links, publications } from "../data/portfolio";

export default function PublicationsPage() {
  return <>
    <PageHero eyebrow="Publications" title="Research, documented and shared." description="A growing body of work across medical AI, computer vision, sustainable machine learning, predictive analytics, and applied data science." />
    <section className="publication-summary"><div className="container summary-grid"><div><strong>{publications.length}</strong><span>Listed publications</span></div><div><strong>IEEE</strong><span>Conference proceedings</span></div><div><strong>Springer</strong><span>LNNS publication</span></div><a href={links.scholar} target="_blank" rel="noreferrer"><GraduationCap /> View Scholar profile <ArrowUpRight /></a></div></section>
    <section className="section cream"><div className="container"><div className="publication-card-list">{publications.map((publication, index) => <article className={publication.featured ? "publication-card featured" : "publication-card"} key={publication.title}><div className="pub-index">{String(index + 1).padStart(2, "0")}</div><div className="pub-body"><div className="meta"><span>{publication.area}</span><span>{publication.year}</span><span>{publication.publisher}</span>{publication.featured && <span className="award-label"><Award /> Best Paper</span>}</div><h2>{publication.title}</h2><p className="authors">{publication.authors}</p><p className="venue"><BookOpen /> {publication.venue}</p><p className="abstract">{publication.abstract}</p><div className="pub-actions"><a href={publication.url ?? links.scholar} target="_blank" rel="noreferrer">{publication.url ? "View publication" : "Google Scholar"} <ArrowUpRight /></a>{publication.doi && <a href={`https://doi.org/${publication.doi}`} target="_blank" rel="noreferrer">DOI: {publication.doi} <ArrowUpRight /></a>}{publication.featured && <a href={links.award} target="_blank" rel="noreferrer">Award details <ArrowUpRight /></a>}</div></div></article>)}</div></div></section>
  </>;
}
