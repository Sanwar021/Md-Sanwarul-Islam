type Props = { eyebrow: string; title: string; description: string };

export default function PageHero({ eyebrow, title, description }: Props) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner reveal">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
