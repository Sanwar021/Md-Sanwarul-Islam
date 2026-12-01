import { useEffect, useRef, useState } from "react";
import { links, profile } from "../data/portfolio";
import "./navigation.css";

const pages = ["Home", "About", "Research", "Publications", "Projects", "Games"];
const path = (name: string) => name === "Home" ? "/" : "/" + name.toLowerCase();

export default function Navbar({ pathname = "/" }: { pathname?: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const background = document.querySelectorAll<HTMLElement>("#main-content, .site-footer");
    background.forEach(el => el.inert = true);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    document.addEventListener("keydown", escape);
    return () => {
      background.forEach(el => el.inert = false);
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  const pageLinks = pages.map(name => <a key={name} href={path(name)} className={pathname === path(name) ? "active" : undefined} aria-current={pathname === path(name) ? "page" : undefined} onClick={() => setOpen(false)}>{name}</a>);
  return <header className="portfolio-nav">
    <div className="portfolio-rail">
      <a className="rail-logo" href="/" aria-label={`${profile.name} home`} onClick={() => setOpen(false)}><img src="/sanwar-mark-256.png" alt="" width="64" height="64" /></a>
      <nav aria-label="Primary navigation">{pageLinks}</nav>
      <a className="rail-scholar" href={links.scholar}>Scholar</a>
      <button className="rail-toggle" ref={toggle} onClick={() => setOpen(!open)} aria-controls="portfolio-menu" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"}><span aria-hidden="true" /></button>
    </div>
    <div id="portfolio-menu" className="portfolio-menu" hidden={!open}>
      {open && <div className="menu-veil" aria-hidden="true"><div className="loading-signature"><img src="/sanwar-mark-256.png" width="82" height="82" alt="" /><span /></div></div>}
      <div className="menu-caption"><strong>Portfolio navigation</strong><span>{profile.name} · {profile.headline}</span></div>
      <nav aria-label="Portfolio navigation">{pageLinks}<a href={links.scholar}>Google Scholar</a><a href={`mailto:${profile.email}`}>Contact</a></nav>
      <div className="menu-caption menu-foot"><span>AI research · Machine learning · Full-stack engineering</span><span>{profile.location}</span></div>
    </div>
  </header>;
}
