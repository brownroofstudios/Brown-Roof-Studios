import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { navItems } from "@/data/site";
import { useGsapMotion } from "@/hooks/useGsapMotion";
import CursorFX from "@/components/CursorFX";

export default function StudioLayout({ children, title, eyebrow, showIntro = true }: { children: React.ReactNode; title: string; eyebrow: string; showIntro?: boolean }) {
  const [theme, setTheme] = useState<"light" | "dark">(() => (localStorage.getItem("brown-roof-theme") as "light" | "dark" | null) ?? "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [location, navigate] = useLocation();
  useEffect(() => {
    localStorage.setItem("brown-roof-theme", theme);
  }, [theme]);
  useEffect(() => {
    setLoading(true);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const timer = window.setTimeout(() => setLoading(false), 720);
    return () => window.clearTimeout(timer);
  }, [location]);
  const root = useRef<HTMLDivElement>(null);
  useGsapMotion(root, [title]);

  const toggleTheme = () => setTheme((current) => { const next = current === "light" ? "dark" : "light"; localStorage.setItem("brown-roof-theme", next); return next; });
  const go = (path: string) => { setMenuOpen(false); navigate(path); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return <div className={`studio-app theme-${theme}`} ref={root}><CursorFX />
    {loading && <div className="page-loader" role="status" aria-live="polite"><div className="loader-ring"><img src="/media/brs-logo.png" alt="Brown Roof Studios" /></div><span>Lighting the lamp…</span></div>}
    <header className="site-header">
      <Link className="brand-lockup" href="/"><img className="brand-logo" src="/media/brs-logo.png" alt="Brown Roof Studios" /><span>BROWN ROOF<br /><small>STUDIOS</small></span></Link>
      <nav className="desktop-nav">{navItems.map(([label, path]) => <Link className={location === path ? "active" : ""} href={path} key={path}>{label}</Link>)}</nav>
      <div className="header-tools"><button className="theme-button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>{theme === "light" ? <Moon size={14} /> : <Sun size={14} />}<span>{theme === "light" ? "Night" : "Day"}</span></button><button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Open or close menu">{menuOpen ? <X size={17} /> : <Menu size={17} />}</button></div>
    </header>
    {menuOpen && <div className="mobile-menu" data-reveal><div className="mobile-menu-title">Come inside</div>{navItems.map(([label, path], index) => <button key={path} onClick={() => go(path)}><span>0{index + 1}</span>{label}<ArrowUpRight size={16} /></button>)}</div>}
    <main>
      {showIntro && <section className={`page-intro ${title.startsWith("Every issue") ? "comic-page-intro" : title.startsWith("Let's talk") ? "contact-page-intro" : ""}`} data-reveal><span className="section-tag">{eyebrow}</span><h1>{title}</h1><div className="page-intro-line" data-line /></section>}
      {children}
    </main>
    <footer className="site-footer"><div className="footer-brand"><img className="footer-logo" src="/media/brs-logo.png" alt="Brown Roof Studios" /><p>Our myths, our heroes, our ink.<br />Heroes who look like us, talk like us, and carry our gods.</p></div><div><span className="footer-label">Look around</span>{navItems.slice(1, 5).map(([label, path]) => <Link href={path} key={path}>{label}</Link>)}</div><div><span className="footer-label">Studio</span><a href="mailto:brownroofstudios@gmail.com">brownroofstudios@gmail.com</a><a href="https://www.brownroofstudios.com">brownroofstudios.com</a></div><div><span className="footer-label">Find us</span><a href="https://x.com">X</a><a href="https://instagram.com/brownroofstudios">Instagram</a></div><div className="footer-bottom"><span>© 2026 Brown Roof Studios</span><span>All characters and places are works of fiction, rooted in the stories we grew up on.</span></div></footer>
  </div>;
}
