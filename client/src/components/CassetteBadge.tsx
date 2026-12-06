/* A small, dismissible "tape" widget that surfaces the podcast on the homepage hero
   without taking over the section — tap it to jump to the full episode archive. */
import { Disc3, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

export default function CassetteBadge() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("brs-cassette-dismissed") === "1") { setDismissed(true); return; }
    const timer = window.setTimeout(() => setVisible(true), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  if (dismissed) return null;

  const close = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setVisible(false);
    setDismissed(true);
    sessionStorage.setItem("brs-cassette-dismissed", "1");
  };

  return (
    <Link href="/under-the-brown-roof" className={`cassette-badge${visible ? " is-visible" : ""}`} aria-label="Listen to the latest episode of Under the Brown Roof">
      <span className="cassette-badge-icon"><Disc3 size={20} /></span>
      <span className="cassette-badge-copy"><strong>Under the Brown Roof</strong><span>Hear the latest episode →</span></span>
      <button className="cassette-badge-close" onClick={close} aria-label="Close">
        <X size={13} />
      </button>
    </Link>
  );
}
