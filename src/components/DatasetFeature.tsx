import { ArrowUpRight, Database, Sprout } from "lucide-react";

export default function DatasetFeature({ detailed = false }: { detailed?: boolean }) {
  return <section className={`dataset-section${detailed ? " dataset-editorial" : ""}`} aria-label="Published research dataset">
    <div className="container">
      <article className="dataset-feature">
        <div className="dataset-copy">
          <span className="eyebrow light"><Database size={14} /> Published dataset &middot; Version 1</span>
          <h2>Jujube Leaf<br /><em>Disease Dataset.</em></h2>
          <p>A new resource for agricultural computer vision: leaf imagery collected at the Bangladesh Agricultural Research Institute in Gazipur, Bangladesh.</p>
          <div className="dataset-tags"><span>Computer vision</span><span>Precision agriculture</span><span>Open data</span></div>
          <a className="button light" href="https://data.mendeley.com/datasets/btbvcfz7z4/1" target="_blank" rel="noopener noreferrer">Explore on Mendeley Data <ArrowUpRight size={18} /></a>
          <span className="dataset-credit">Co-contributed by Md Sanwarul Islam &amp; collaborators</span>
        </div>
        <div className="dataset-panel">
          <div className="dataset-panel-heading"><Sprout size={26} /><span>The collection</span></div>
          <div className="dataset-total"><strong>3,498</strong><span>high-resolution leaf images</span></div>
          <div className="dataset-stats"><div><strong>1,126</strong><span>Original images</span></div><div><strong>2,372</strong><span>Augmented images</span></div><div><strong>05</strong><span>Classes</span></div></div>
          <div className="dataset-classes"><span>Healthy</span><span>Chafer Beetle</span><span>Mealybug Insect</span><span>Leaf End Rot</span><span>Nutritional Deficiency</span></div>
          <div className="dataset-meta"><span>03 June 2026</span><span>CC BY 4.0</span></div>
        </div>
        {detailed && <div className="dataset-details"><div><span className="eyebrow light">Collection &amp; preparation</span><p>Original JPG photographs captured on 22 March 2025 using a Google Pixel 6. Augmentation includes flipping, rotation, and zooming, with original and augmented images organized into separate, class-specific folders.</p></div><div><span className="eyebrow light">Persistent research record</span><a href="https://doi.org/10.17632/btbvcfz7z4.1" target="_blank" rel="noopener noreferrer">DOI: 10.17632/btbvcfz7z4.1 <ArrowUpRight size={16} /></a><p>Explore the complete contributor list, files, and citation details in the published record.</p></div></div>}
        <div className="dataset-impact" aria-label="PlumX metrics snapshot">
          <div className="dataset-impact-label"><span className="eyebrow">Dataset engagement</span><h3>PlumX Metrics</h3><a className="dataset-report-link" href="https://plu.mx/plum/a/?doi=10.17632/btbvcfz7z4&amp;theme=plum-bigben-theme" target="_blank" rel="noopener noreferrer">View PlumX report <ArrowUpRight size={16} /></a></div>
          <dl className="dataset-impact-values"><div><dt>Total usage</dt><dd>485</dd></div><div><dt>Downloads</dt><dd>316</dd></div><div><dt>Views</dt><dd>169</dd></div></dl>
          <p className="dataset-impact-note">Recorded 8 December 2026 from the supplied PlumX report. Visit PlumX for current metrics.</p>
        </div>
      </article>
    </div>
  </section>;
}
