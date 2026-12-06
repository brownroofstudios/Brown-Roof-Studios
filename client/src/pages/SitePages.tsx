import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Play, User, X } from "lucide-react";
import StudioLayout from "@/components/StudioLayout";
import { aboutChapters, characters, comics, episodes, galleryItems, team, unreleasedSeries } from "@/data/site";
import { useGsapMotion } from "@/hooks/useGsapMotion";
import EpisodePlayer from "@/components/EpisodePlayer";
import CassetteBadge from "@/components/CassetteBadge";

function PageSection({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) { return <section className={`content-section ${className}`} id={id} data-reveal>{children}</section>; }

function FullScreenImageViewer({ src, alt, onClose, showDownload = true }: { src: string; alt: string; onClose: () => void; showDownload?: boolean }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  return <div className="image-viewer-backdrop" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}><div className="image-viewer-panel" role="dialog" aria-modal="true" aria-label="Expanded image viewer"><button className="image-viewer-close" onClick={onClose} aria-label="Close image viewer"><X size={20} /></button><img src={src} alt={alt} />{showDownload && <a className="image-viewer-download" href={src} download onClick={(event) => event.stopPropagation()}><Download size={16} /> Download image</a>}</div></div>;
}

type ComicItem = { status: string; title: string; image: string; previewImages: string[]; copy: string; meta: string; readHref?: string };

function ComicReader({ comic, onClose }: { comic: ComicItem; onClose: () => void }) {
  const pages = comic.previewImages;
  const issueNumber = Number(comic.title.match(/Issue (\d+)/i)?.[1] ?? 0);
  const isDownload = issueNumber === 1 || issueNumber === 2;
  const fullIssueLinkProps = isDownload ? { download: true } : { target: "_blank", rel: "noreferrer" };
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const pointerStart = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const goTo = (nextPage: number, nextDirection: "next" | "prev") => {
    if (nextPage < 0 || nextPage >= pages.length) return;
    setDirection(nextDirection);
    setPage(nextPage);
  };
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight" || event.key === "PageDown") goTo(page + 1, "next");
      if (event.key === "ArrowLeft" || event.key === "PageUp") goTo(page - 1, "prev");
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previousOverflow; };
  }, [onClose, page]);
  return <div className="comic-reader-backdrop" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}>
    <section className="comic-reader" role="dialog" aria-modal="true" aria-labelledby="comic-reader-title" onPointerDown={(event) => { if (event.button !== 0) return; pointerStart.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId }; setIsDragging(true); event.currentTarget.setPointerCapture(event.pointerId); }} onPointerMove={(event) => { if (!pointerStart.current || event.pointerId !== pointerStart.current.pointerId) return; const dx = event.clientX - pointerStart.current.x; const dy = event.clientY - pointerStart.current.y; if (Math.abs(dx) > Math.abs(dy)) { event.preventDefault(); setDragX(Math.max(-180, Math.min(180, dx))); } }} onPointerUp={(event) => { if (!pointerStart.current || event.pointerId !== pointerStart.current.pointerId) return; const distance = event.clientX - pointerStart.current.x; if (Math.abs(distance) > 42) goTo(page + (distance < 0 ? 1 : -1), distance < 0 ? "next" : "prev"); pointerStart.current = null; setDragX(0); setIsDragging(false); }} onPointerCancel={() => { pointerStart.current = null; setDragX(0); setIsDragging(false); }}>
      <header className="comic-reader-header"><div><span className="section-tag">Reading room</span><h2 id="comic-reader-title">{comic.title}</h2></div><div className="comic-reader-header-actions">{comic.readHref && <a className="comic-reader-full-link" href={comic.readHref} {...fullIssueLinkProps} onPointerDown={(event) => event.stopPropagation()}>{isDownload ? "Download" : "Buy now"} {isDownload ? <Download size={14} /> : <ArrowUpRight size={14} />}</a>}<button type="button" className="comic-reader-close" onPointerDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); onClose(); }} aria-label="Close reader"><X size={20} /></button></div></header>
      <div className="comic-reader-stage"><button className="comic-reader-nav prev" onPointerDown={(event) => event.stopPropagation()} onClick={() => goTo(page - 1, "prev")} disabled={page === 0} aria-label="Previous page"><ArrowLeft size={22} /></button><div className={`comic-reader-page comic-reader-page-${direction}${isDragging ? " is-dragging" : ""}`} style={isDragging ? { transform: `translate3d(${dragX}px, 0, 0) rotateY(${dragX * -0.08}deg)`, transition: "none" } : undefined}><img src={pages[page]} alt={`${comic.title}, page ${page + 1} of ${pages.length}`} /></div><button className="comic-reader-nav next" onPointerDown={(event) => event.stopPropagation()} onClick={() => goTo(page + 1, "next")} disabled={page === pages.length - 1} aria-label="Next page"><ArrowRight size={22} /></button></div>
      <footer className="comic-reader-footer"><span>Page {String(page + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}</span><div className="comic-reader-progress" aria-label="Reader progress">{pages.map((_, index) => <button key={index} className={index === page ? "active" : ""} onPointerDown={(event) => event.stopPropagation()} onClick={() => goTo(index, index > page ? "next" : "prev")} aria-label={`Go to page ${index + 1}`} />)}</div><span className="comic-reader-hint">Swipe, or tap the arrows</span></footer>
    </section>
  </div>;
}

function ComicDetailModal({ comic, issueNumber, onClose, onRead }: { comic: ComicItem; issueNumber: number; onClose: () => void; onRead: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previousOverflow; };
  }, [onClose]);

  const isFree = comic.status === "Free";
  const isPaid = comic.status === "Paid";
  const isComingSoon = comic.status === "Coming soon";
  const isReadable = !isComingSoon;
  return <div className="comic-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}>
    <section className="comic-modal" role="dialog" aria-modal="true" aria-labelledby="comic-modal-title">
      <button className="comic-modal-close" onClick={onClose} aria-label="Close comic details"><X size={20} /></button>
      <div className="comic-modal-cover-wrap"><div className="comic-modal-cover"><img src={comic.image} alt={`${comic.title} cover`} /><span>{isFree ? "FREE ISSUE" : isComingSoon ? "COMING SOON" : isPaid ? "PAID ISSUE" : comic.status}</span><b>{issueNumber ? `ISSUE ${issueNumber}` : "COMING SOON"}</b></div></div>
      <div className="comic-modal-content"><div className="comic-modal-kicker"><span>Brown Roof Comics</span><span>{isReadable ? "Read online" : comic.meta}</span></div><h2 id="comic-modal-title">{comic.title}</h2><p className="comic-modal-description">{comic.copy}</p><div className="comic-modal-previews">{comic.previewImages.map((image, index) => <figure key={`${comic.title}-preview-${index}`}><button className="comic-preview-trigger" onClick={onRead} aria-label={`Open ${comic.title} preview image ${index + 1} in the reading room`}><img src={image} alt={`${comic.title} preview image ${index + 1}`} /></button><figcaption>Preview 0{index + 1}</figcaption></figure>)}</div>{isReadable ? <button className="comic-modal-action is-read" onClick={onRead}>Read now<ArrowUpRight size={17} /></button> : <button className="comic-modal-action is-coming" onClick={() => window.alert("This one is still cooking under the Brown Roof. Come back soon.")}>Coming soon<ArrowUpRight size={17} /></button>}<span className="comic-modal-note">{isFree ? "No paywall, no stress. Just step under the roof." : isComingSoon ? "Not out yet, but keep your eyes here." : "Read it online, one page at a time, under the roof."}</span></div>
    </section>
  </div>;
}

function EpisodeDetailModal({ episode, onClose }: { episode: (typeof episodes)[number]; onClose: () => void }) {
  const [number, title, copy, , image] = episode;
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previousOverflow; };
  }, [onClose]);
  return <div className="episode-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.currentTarget === event.target) onClose(); }}>
    <section className="episode-modal" role="dialog" aria-modal="true" aria-labelledby="episode-modal-title">
      <button className="episode-modal-close" onClick={onClose} aria-label="Close episode player"><X size={20} /></button>
      <div className="episode-modal-art"><img src={image} alt="" /><span>{number}</span></div>
      <div className="episode-modal-content"><div className="episode-modal-kicker"><span>Under the Brown Roof</span><span>EP. {number}</span></div><h2 id="episode-modal-title">{title}</h2><p>{copy}</p><EpisodePlayer title={title} episodeLabel={`EP. ${number}`} /><a className="episode-space-button" href="https://x.com/i/spaces" target="_blank" rel="noreferrer"><X size={16} /> Listen on X Spaces <ArrowUpRight size={15} /></a></div>
    </section>
  </div>;
}

const homePinups = [
  { image: "/media/Gbonka-Pin-Up.png", title: "GBÓNKÀ · PINUP" },
  { image: "/media/Jakuta-Gbonka-Timi-Pin-Up-1.png", title: "JÀKÚTÀ / GBÓNKÀ / TÌMÍ · 01" },
  { image: "/media/Jakuta-Gbonka-Timi-Pin-Up-2.png", title: "JÀKÚTÀ / GBÓNKÀ / TÌMÍ · 02" },
  { image: "/media/Jakuta-Pin-Up-1.png", title: "JÀKÚTÀ · PINUP" },
  { image: "/media/Jakuta-Team-Chibi-Pin-Up-1.png", title: "JÀKÚTÀ TEAM · CHIBI" },
  { image: "/media/Timi-Pin-Up.png", title: "TÌMÍ · PINUP" },
  { image: "/media/Yemoja-Pin-Up-1.png", title: "YEMỌJA · PINUP" },
] as const;

export function HomePage() {
  const ref = useRef<HTMLDivElement>(null); useGsapMotion(ref);
  const [pinupIndex] = useState(() => Math.floor(Math.random() * homePinups.length));
  const pinup = homePinups[pinupIndex];
  return <StudioLayout eyebrow="Home / Our myths, our heroes" title="Stories with thunder in their ink." showIntro={false}><div ref={ref}>
    <section className="home-hero"><div className="home-hero-copy" data-reveal><span className="section-tag">Welcome under the roof.</span><h2>Stories with<br /><em>thunder</em> in<br />their ink.</h2><p>Brown Roof Studios is an African comic book studio. We tell stories built around the worlds of myths we grew up on. All drawn bold, drawn proud, drawn by us.</p><div className="action-row"><a className="button-fill" href="#featured">Read Jàkútà #1, it's free <ArrowUpRight size={15} /></a><a className="button-line" href="/about">Come under the roof</a></div></div><div className={`home-hero-art hero-cover-${pinupIndex}`}><img className="hero-cover-image" src={pinup.image} alt={`${pinup.title} artwork`} data-parallax /><span className="hero-cover-caption">{pinup.title}</span></div><CassetteBadge /></section>
    <div className="ticker"><span>JÀKÚTÀ · OUR MYTHS, OUR HEROES · MADE IN NIGERIA · JÀKÚTÀ · OUR MYTHS, OUR HEROES · MADE IN NIGERIA · </span></div>
    <PageSection className="quote-section"><span className="section-tag">Why we draw</span><blockquote>“There is a void, a story untold, and a legend yet to be relayed. It is our responsibility as Africans to make heroes in our own image, to tell our own stories in our own way.”</blockquote><span className="quote-credit">Adedayo Erivic.</span></PageSection>
    <PageSection className="feature-section" id="featured"><div><span className="section-tag">Start here</span><h2>The legend, told again,<br /><em>the way it should be.</em></h2><p>Jàkútà Issue 1 is where it all begins. An exiled prince, a brother in chains, three days on the clock, and the birth of the god the world will call Ṣàngó.</p><a className="button-line" href="/comics">See every issue <ArrowUpRight size={15} /></a></div><div className="feature-card"><img src="/media/Jakuta-Pin-Up.png" alt="Jàkútà Pinup 2 artwork" data-parallax /><div className="feature-card-meta"><b>PINUP 02</b><h3>Jàkútà</h3></div></div></PageSection>
    <PageSection className="home-gallery"><div><span className="section-tag">Straight from the drawing table</span><h2>Pinups, inks,<br /><em>and pages still drying.</em></h2><a className="button-line" href="/gallery">Open the gallery <ArrowUpRight size={15} /></a></div><div className="gallery-mini" data-stagger>{galleryItems.slice(0, 4).map((item) => <div className="mini-tile" key={item.title}><img src={item.image} alt={item.title} /><span>{item.category}</span></div>)}</div></PageSection>
    <PageSection className="podcast-tease"><span className="section-tag">The podcast</span><h2>Under the<br /><em>Brown Roof.</em></h2><p>Pull up a stool. Every episode, we sit down and talk myth, craft, and how Jàkútà came to life. No rush, no script, just us.</p><EpisodePlayer compact /><a className="button-fill" href="/under-the-brown-roof">Start listening <ArrowUpRight size={15} /></a></PageSection>
    <PageSection className="stats-row" data-stagger>{[["01", "Issue out now, free to read"], ["4+", "Heroes and counting"], ["3", "Kingdoms in play"], ["100%", "Drawn and coloured by our own hands"]].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</PageSection>
    <PageSection className="home-contact"><span className="section-tag">Oya, come in</span><h2>Got a question,<br /><em>a pitch, or a big idea?</em></h2><a className="contact-link" href="/contact">Talk to us <ArrowUpRight size={16} /></a></PageSection>
  </div></StudioLayout>;
}

export function AboutPage() { const ref = useRef<HTMLDivElement>(null); useGsapMotion(ref); return <StudioLayout eyebrow="The story of the roof" title="A house built for telling."><div ref={ref}><PageSection className="narration-intro"><p>Scroll slowly, this one is meant to be heard. An elder tells it the way our stories have always travelled, from mouth to ear, under the roof. Sound off? No wahala, every word is written below.</p><EpisodePlayer /><span className="audio-note">Narrated by the elder. Press play and listen.</span></PageSection><section className="chapter-stack">{aboutChapters.map((chapter) => <article className="chapter" data-reveal key={chapter.number}><div className="chapter-index">{chapter.number}</div><div><span className="chapter-yoruba">{chapter.yoruba}</span><h2>{chapter.title}</h2></div><div className="chapter-subtext"><p>{chapter.body}</p></div></article>)}</section><PageSection className="about-cta"><a className="button-fill" href="/comics">Read Jàkútà, it's free <ArrowUpRight size={15} /></a><a className="button-line" href="/under-the-brown-roof">Hear the podcast</a></PageSection><PageSection className="team-section"><span className="section-tag">Meet the hands</span><h2>The hands<br /><em>behind the thunder.</em></h2><div className="team-grid" data-stagger>{team.map((member) => <article className={`profile-card${member.former ? " is-former" : ""}`} key={member.name}><div className="profile-card-avatar" role="img" aria-label={`${member.name}, profile picture coming soon`}><User size={30} strokeWidth={1.6} aria-hidden="true" /></div><h3>{member.name}</h3><span>{member.role}</span><p>{member.bio}</p></article>)}</div></PageSection></div></StudioLayout>; }

function ComicShelfSection({ label, description, items, onSelect, onRead, allView = false }: { label: string; description: string; items: ComicItem[]; onSelect: (comic: ComicItem, issueNumber: number) => void; onRead: (comic: ComicItem) => void; allView?: boolean }) {
  const seriesClass = (label.toLowerCase().includes("jakuta") || label.includes("Jàkútà")) ? "jakuta" : label.toLowerCase().includes("zena") ? "zena" : label.toLowerCase().includes("detective") ? "detective" : "srs";
  return <PageSection className={`comic-shelf ${allView ? "all-view" : ""} comic-shelf-${seriesClass}`} data-stagger><div className="comic-shelf-head"><span className="section-tag">{label}</span><p>{description}</p></div><div className="comic-book-grid">{items.map((comic, index) => { const issueMatch = comic.title.match(/Issue (\d+)/i); const issueNumber = issueMatch ? Number(issueMatch[1]) : 0; return <article className="comic-book" data-reveal key={comic.title} role="button" tabIndex={0} onClick={() => onSelect(comic, issueNumber)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(comic, issueNumber); } }}><div className="comic-book-stack"><div className="comic-page page-one" /><div className="comic-page page-two" /><div className="comic-page page-three" /><div className="comic-cover"><img src={comic.image} alt={comic.title} /><span className="comic-status">{comic.status}</span><span className="comic-issue">{issueNumber ? `ISSUE ${issueNumber}` : "COMING SOON"}</span></div></div><div className="comic-book-facts"><span className="section-tag">Peek inside →</span><h2>{comic.title}</h2><p>{comic.copy}</p><div className="comic-meta"><span>{comic.meta}</span>{comic.status === "Coming soon" ? <span>Coming soon</span> : <button className="comic-read-now-button" onClick={(event) => { event.stopPropagation(); onRead(comic); }}>Read now <ArrowUpRight size={13} /></button>}</div></div></article>; })}</div></PageSection>;
}

export function ComicsPage() { const ref = useRef<HTMLDivElement>(null); const [filter, setFilter] = useState("All"); const [selectedComic, setSelectedComic] = useState<{ comic: ComicItem; issueNumber: number } | null>(null); const [readerComic, setReaderComic] = useState<ComicItem | null>(null); useGsapMotion(ref, [filter]); const filtered = useMemo(() => [...comics].sort((a, b) => Number(b.title.match(/Issue (\d+)/)?.[1] ?? 0) - Number(a.title.match(/Issue (\d+)/)?.[1] ?? 0)), []); const jakutaItems = filter === "Free" ? filtered.filter((item) => item.status === "Free") : filter === "Paid" ? filtered.filter((item) => item.status === "Paid") : filter === "Jakuta" || filter === "All" ? filtered : []; const shelfSections = filter === "All" ? [{ label: "03 / Jàkútà", description: "Six issues, one storm god, one first arc. Pick any cover and peek inside.", items: filtered }, { label: "04 / Zena", description: "Something new is brewing beyond the roof. Zena is coming soon.", items: [unreleasedSeries[0]] }, { label: "05 / Detective Abraham", description: "The case file is still sealed. Detective Abraham is coming soon... and he already knows you are curious.", items: [unreleasedSeries[1]] }, { label: "06 / SRS", description: "A signal has been picked up. SRS is coming soon... keep your ears open.", items: [unreleasedSeries[2]] }] : filter === "Jakuta" || filter === "Free" || filter === "Paid" ? [{ label: `${filter === "Jakuta" ? "03" : filter === "Free" ? "03" : "03"} / Jàkútà`, description: filter === "Free" ? "The free doorway into Jàkútà. Step in, no payment needed.": filter === "Paid" ? "Issues 2–5 are available to read under the roof. Choose an issue and step into its reading room.": "Six issues, one storm god, one first arc. Pick any cover and peek inside.", items: jakutaItems }] : filter === "Zena" ? [{ label: "04 / Zena", description: "Something new is brewing beyond the roof. Zena is coming soon.", items: [unreleasedSeries[0]] }] : filter === "Detective Abraham" ? [{ label: "05 / Detective Abraham", description: "The case file is still sealed. Detective Abraham is coming soon... and he already knows you are curious.", items: [unreleasedSeries[1]] }] : [{ label: "06 / SRS", description: "A signal has been picked up. SRS is coming soon... keep your ears open.", items: [unreleasedSeries[2]] }]; const chooseComic = (comic: ComicItem, issueNumber: number) => setSelectedComic({ comic, issueNumber }); const openReader = (comic: ComicItem) => { setReaderComic(comic); setSelectedComic(null); }; return <StudioLayout eyebrow="Our comics" title="Every issue under the brown roof."><div ref={ref}><PageSection className="catalogue-intro comic-intro-sequence"><span className="section-tag">01 / Pick a world</span><p>Jàkútà is the first world under the roof, and it is only the beginning. Zena, Detective Abraham, and SRS are on the way, each one with its own myth.</p><div className="filter-row">{["Free", "Paid", "All", "Jakuta", "Zena", "Detective Abraham", "SRS"].map((option) => <button className={filter === option ? "selected" : ""} onClick={() => setFilter(option)} key={option}>{option === "Jakuta" ? "Jàkútà" : option}</button>)}</div></PageSection><PageSection className="comic-facts-band" data-stagger><span className="section-tag">02 / At a glance</span><div><strong>06</strong><span>Jàkútà issues planned</span></div><div><strong>4</strong><span>Worlds under the roof</span></div><div><strong>3</strong><span>New series on the way</span></div><div><strong>∞</strong><span>Stories still to tell</span></div></PageSection>{shelfSections.map((section) => <ComicShelfSection key={section.label} label={section.label} description={section.description} items={section.items} onSelect={chooseComic} onRead={openReader} allView={filter === "All"} />)}<PageSection className="comic-endnote"><span className="section-tag">07 / More to come</span><h2>The roof<br /><em>keeps growing.</em></h2><a className="button-fill" href="/gallery">Go through the art <ArrowUpRight size={15} /></a></PageSection></div>{selectedComic && <ComicDetailModal comic={selectedComic.comic} issueNumber={selectedComic.issueNumber} onClose={() => setSelectedComic(null)} onRead={() => openReader(selectedComic.comic)} />}{readerComic && <ComicReader comic={readerComic} onClose={() => setReaderComic(null)} />}</StudioLayout>; }

export function CharactersPage() { const ref = useRef<HTMLDivElement>(null); useGsapMotion(ref); return <StudioLayout eyebrow="The people in the myth" title="Meet the characters."><div ref={ref}><PageSection className="characters-intro"><span className="section-tag">01 / Under the roof</span><p>Every legend is carried by someone. Meet the storm, the stone, the arrow, and the current moving through the world of Jàkútà.</p></PageSection><PageSection className="characters-grid" data-stagger>{characters.map((character, index) => <article className={`character-card character-card-${index + 1}`} key={character.name} data-reveal><div className="character-card-art"><img src={character.image} alt={`${character.name} character artwork`} data-parallax /><span>0{index + 1}</span><b>{character.accent}</b></div><div className="character-card-copy"><span className="section-tag">{character.role}</span><h2>{character.name}</h2><p>{character.bio}</p><a className="button-line" href="/gallery">See the artwork <ArrowUpRight size={15} /></a></div></article>)}</PageSection><PageSection className="characters-endnote"><span className="section-tag">06 / The world extends</span><h2>One roof.<br /><em>Many legends.</em></h2><a className="button-fill" href="/comics">Read Jàkútà <ArrowUpRight size={15} /></a></PageSection></div></StudioLayout>; }

export function GalleryPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [selectedGallery, setSelectedGallery] = useState<{ title: string; category: string; image: string; date: string } | null>(null);
  useGsapMotion(ref, [filter, sort]);
  const filters = ["All", "Pinup", "Inks", "Cover Art", "Illustration"];
  const filtered = (filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter))
    .slice()
    .sort((a, b) => sort === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
  const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  return <StudioLayout eyebrow="The art board" title="Pencils, inks, and colour.">
    <div ref={ref}>
      <PageSection className="gallery-intro-page">
        <p>Pinups, line art, and pages straight from the drawing table. Pick a type, sort by date, then tap anything to zoom in, just like your own camera roll.</p>
        <div className="gallery-controls">
          <div className="filter-row">{filters.map((option) => <button className={filter === option ? "selected" : ""} onClick={() => setFilter(option)} key={option}>{option}</button>)}</div>
          <div className="sort-row" role="group" aria-label="Sort gallery by date">
            <button className={sort === "newest" ? "selected" : ""} onClick={() => setSort("newest")}>Newest</button>
            <button className={sort === "oldest" ? "selected" : ""} onClick={() => setSort("oldest")}>Oldest</button>
          </div>
        </div>
      </PageSection>
      <PageSection className="gallery-roll" data-stagger>
        {filtered.map((item) => (
          <button className="gallery-tile" data-cursor="View" key={item.title + item.date} onClick={() => setSelectedGallery(item)}>
            <img src={item.image} alt={item.title} loading="lazy" />
            <div className="gallery-tile-overlay">
              <span className="gallery-tile-category">{item.category}</span>
              <strong className="gallery-tile-title">{item.title}</strong>
              <span className="gallery-tile-date">{formatDate(item.date)}</span>
            </div>
          </button>
        ))}
      </PageSection>
    </div>
    {selectedGallery && <FullScreenImageViewer src={selectedGallery.image} alt={`${selectedGallery.title}, ${selectedGallery.category}`} onClose={() => setSelectedGallery(null)} />}
  </StudioLayout>;
}

export function PodcastPage() { const ref = useRef<HTMLDivElement>(null); const [selectedEpisode, setSelectedEpisode] = useState<(typeof episodes)[number] | null>(null); useGsapMotion(ref); return <StudioLayout eyebrow="The podcast" title="Under the Brown Roof."><div ref={ref}><PageSection className="podcast-intro-page"><p>Pull up a stool. Every episode, we sit under a full moon and talk myth, craft, and the making of Jàkútà, the way stories were always meant to travel... out loud, unhurried, together.</p><EpisodePlayer /><div className="action-row"><a className="button-fill" href="#episodes">Start listening <ArrowUpRight size={15} /></a><a className="button-line" href="#prompt">Send us a question</a></div></PageSection><PageSection className="podcast-about"><span className="section-tag">What this is</span><h2>Real talk,<br /><em>no press release.</em></h2><p>Under the Brown Roof is where we talk shop. The story choices, the research, the myths we left out, and the arguments that made a page better. No script, no polish, just the roof and the moon.</p><div className="stats-row compact"><div><strong>5</strong><span>Episodes so far</span></div><div><strong>~40</strong><span>Minutes on average</span></div><div><strong>Biweekly</strong><span>A fresh episode every two weeks</span></div></div></PageSection><PageSection className="episode-section" id="episodes"><span className="section-tag">Listen</span><h2>Missed one? Catch up.</h2><div className="episode-list" data-stagger>{episodes.map((episode) => { const [number, title, copy, duration, image] = episode; return <article className="episode" key={number}><div className="episode-art"><img src={image} alt="" /><span>{number}</span></div><div><h3>{title}</h3><p>{copy}</p><small>{duration} · tap to listen</small></div><button aria-label={`Play ${title}`} onClick={() => setSelectedEpisode(episode)}><Play size={16} /></button></article>; })}</div></PageSection><PageSection className="prompt-section" id="prompt"><span className="section-tag">Be part of it</span><h2>Got a question<br /><em>for the next one?</em></h2><p>Send a question, a theory, or a myth you think we should cover. Our favourites get read out loud, on air.</p><form><label>Your name<input type="text" placeholder="Your name" /></label><label>Your question or idea<textarea rows={4} placeholder="What do you want us to talk about?" /></label><button className="button-fill" type="button">Send it under the roof <ArrowUpRight size={15} /></button></form></PageSection></div>{selectedEpisode && <EpisodeDetailModal episode={selectedEpisode} onClose={() => setSelectedEpisode(null)} />}</StudioLayout>; }

export function ContactPage() { const ref = useRef<HTMLDivElement>(null); useGsapMotion(ref); return <StudioLayout eyebrow="Reach the studio" title="Let's talk stories."><div ref={ref}><PageSection className="contact-intro"><p>Pitches, partnerships, press, or you just want to tell us that axe scene hit hard. Send it, we read everything.</p></PageSection><PageSection className="contact-layout"><form className="contact-form" data-stagger><label>Name<input type="text" placeholder="Your name" /></label><label>Email<input type="email" placeholder="you@example.com" /></label><label>Subject<select><option>General question</option><option>Press and media</option><option>Collaboration or pitch</option><option>Help with the site or an issue</option></select></label><label>Message<textarea rows={7} placeholder="Tell us what is on your mind..." /></label><button className="button-fill" type="button">Send it our way <ArrowUpRight size={15} /></button></form><div className="contact-details" data-stagger><span className="section-tag">Find the studio</span><p className="contact-details-intro">Choose a door. We’ll meet you under the roof.</p><div className="contact-actions"><a className="contact-action" href="mailto:brownroofstudios@gmail.com"><span>Email the studio</span><small>brownroofstudios@gmail.com</small><ArrowUpRight size={16} /></a><a className="contact-action" href="https://instagram.com/brownroofstudios" target="_blank" rel="noreferrer"><span>Instagram</span><small>@brownroofstudios</small><ArrowUpRight size={16} /></a><a className="contact-action" href="https://x.com/brs_comics" target="_blank" rel="noreferrer"><span>X</span><small>@brs_comics</small><ArrowUpRight size={16} /></a></div><div className="contact-origin"><span className="section-tag">Based in</span><p>Nigeria, building for the world.</p></div></div></PageSection></div></StudioLayout>; }
