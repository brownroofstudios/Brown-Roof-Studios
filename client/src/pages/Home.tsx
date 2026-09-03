import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Moon, Sun } from "lucide-react";

/**
 * Scroll-first studio direction: direct entry, stacked editorial sections, strong
 * day/night contrast, and motion that reveals content without hiding it.
 */

const projects = [
  { number: "01", title: "JÀKÚTÀ", meta: "Issue 01 · African myth, reimagined", image: "/media/jakuta-1.png", accent: "Thunder" },
  { number: "02", title: "UNDER THE ROOF", meta: "Audio stories · In progress", image: "/media/brown-roof-studio.png", accent: "Listening" },
];

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  return (
    <main className={`site-shell theme-${theme}`} id="top">
      <header className="floating-header">
        <a className="micro-brand" href="#top">BROWN ROOF <span>STUDIOS</span></a>
        <nav className="header-nav"><a href="#about">About</a><a href="#comics">Comics</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></nav>
        <div className="header-actions"><span className="coordinate">BR / 001</span><button className="theme-toggle" onClick={() => setTheme((current) => current === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>{theme === "light" ? <Moon size={14} /> : <Sun size={14} />}<span>{theme === "light" ? "Night" : "Day"}</span></button></div>
      </header>

      <section className="direct-hero" aria-label="Brown Roof Studios introduction">
        <div className="hero-topline"><span>Independent comic studio</span><span>Lagos · Everywhere</span></div>
        <div className="direct-hero-copy"><span className="section-tag">Stories forged from living myth.</span><h1>Stories forged<br />for <em>thunder</em><br />& ink.</h1><p>Brown Roof Studios is an African comic-book and storytelling studio. We build worlds from the myths we grew up on — bold, unflinching, and drawn by us.</p><div className="hero-buttons"><a className="button-fill" href="#comics">Read issue 01 — free <ArrowUpRight size={15} /></a><a className="button-line" href="#about">Our point of view</a></div></div>
        <div className="direct-hero-art"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><img src="/media/brown-roof-hero.png" alt="Ink and paper artwork from Brown Roof Studios" /><span className="art-caption">Jàkútà · Issue 01<br />Story / Art / Colour</span></div>
        <div className="hero-bottomline"><span>Scroll to explore <ArrowDownRight size={14} /></span><span>Made in Nigeria / For everywhere</span></div>
      </section>

      <div className="ticker" aria-hidden="true"><span>JÀKÚTÀ · AFRICAN MYTH, REIMAGINED · MADE IN NIGERIA · JÀKÚTÀ · AFRICAN MYTH, REIMAGINED · MADE IN NIGERIA · </span></div>

      <section className="manifesto" id="about"><div className="section-index">01</div><div><span className="section-tag">Why we draw</span><blockquote>“There is a void, a story untold, and a legend yet to be relayed. It is our responsibility to make heroes in our own image.”</blockquote></div><div className="manifesto-sign">— Brown Roof Studios<br /><span>From the drawing table</span></div></section>

      <section className="release-section" id="comics"><div className="section-head"><div><span className="section-tag">Featured release</span><h2>The legend<br /><em>retold, again.</em></h2></div><a className="button-line" href="#contact">Browse the catalogue <ArrowUpRight size={15} /></a></div><div className="project-grid">{projects.map((project, index) => <a className={`project project-${index + 1}`} href="#contact" key={project.number}><div className="project-visual"><img src={project.image} alt="" /><span>{project.number}</span><b>{project.accent}</b></div><div className="project-copy"><span>{project.meta}</span><h3>{project.title}</h3><ArrowUpRight size={19} /></div></a>)}</div></section>

      <section className="craft-section"><div className="craft-heading"><span className="section-tag">Craftsmanship</span><h2>Built for the<br /><em>hyper-modern reader.</em></h2></div><div className="craft-grid"><article><span>01</span><h3>Anthology bundles</h3><p>Digital editions compiled into thematic archives that reward a second read.</p></article><article><span>02</span><h3>Kinetic art</h3><p>Story-paced visuals that bring panels to life as you move through the page.</p></article><article><span>03</span><h3>Quick hits</h3><p>Stories designed to be consumed in two minutes and remembered for much longer.</p></article></div></section>

      <section className="gallery-strip" id="gallery"><div className="gallery-intro"><span className="section-tag">From the drawing table</span><h2>Pin-ups, inks<br /><em>& in-progress pages.</em></h2><a className="button-line" href="#contact">Open the gallery <ArrowUpRight size={15} /></a></div><div className="gallery-collage"><div className="collage-card card-a"><img src="/media/brown-roof-panel.png" alt="Comic texture and ink panel" /></div><div className="collage-card card-b"><img src="/media/brown-roof-studio.png" alt="Studio desk with drawing materials" /></div><div className="collage-mark">BRS<br /><span>01</span></div></div></section>

      <section className="contact-section" id="contact"><span className="section-tag">Step under the roof</span><h2>Bring a story.<br /><em>Stay awhile.</em></h2><a className="contact-link" href="mailto:brownroofstudios@gmail.com">brownroofstudios@gmail.com <ArrowUpRight size={19} /></a></section>
      <footer className="footer"><span>© 2026 Brown Roof Studios</span><span>African myth, reimagined in ink.</span><span>Made slowly · Read widely</span></footer>
    </main>
  );
}
