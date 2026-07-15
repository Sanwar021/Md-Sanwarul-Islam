import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navItems = [
  ["Home", "/"],
  ["Publications", "/publications"],
  ["Research", "/research"],
  ["Projects", "/projects"],
  ["About", "/about"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const closeOnDesktop = () => window.innerWidth > 980 && setOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand" aria-label="Sanwar Islam home">
          <span className="brand-logo-wrap"><img className="brand-logo" src="/sanwar-logo.png" alt="" /></span>
          <span><strong>Sanwar Islam</strong><small>AI Researcher</small></span>
        </Link>
        <button type="button" className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-navigation" aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary-navigation" className={open ? "nav-links is-open" : "nav-links"} aria-label="Primary navigation">
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === "/"} className={({ isActive }) => isActive ? "active" : ""}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      {open && <button type="button" className="nav-backdrop" aria-label="Close navigation" onClick={() => setOpen(false)} />}
    </header>
  );
}
