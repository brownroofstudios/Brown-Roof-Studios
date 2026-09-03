/* Style note: centered Brown Roof threshold; the logo is the portal, with a glowing sun above it, warm window light below, and the illuminated door as the entry destination. */
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function RoofEntry() {
  // Show the threshold on every full refresh; once entered, the overlay exits for the current app session.
  const [shouldRender, setShouldRender] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!shouldRender) return;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [shouldRender]);

  useEffect(() => {
    if (!isOpening) return;
    const timeout = window.setTimeout(() => setIsExiting(true), 1700);
    return () => window.clearTimeout(timeout);
  }, [isOpening]);

  useEffect(() => {
    if (!isExiting) return;
    const timeout = window.setTimeout(() => setShouldRender(false), 4850);
    return () => window.clearTimeout(timeout);
  }, [isExiting]);

  if (!shouldRender) return null;

  return (
    <div className={`roof-entry ${isOpening ? "is-opening" : ""} ${isExiting ? "is-exiting" : ""}`} role="dialog" aria-modal="true" aria-labelledby="roof-entry-title">
      <video className="roof-entry-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
        <source src="/media/JakutaIntro.mp4" type="video/mp4" />
      </video>
      <div className="roof-entry-shade" aria-hidden="true" />
      <div className="roof-entry-layout">
        <div className="roof-entry-copy">
          <span className="roof-entry-kicker">Stories forged from living myth.</span>
          <h1 id="roof-entry-title">Come under<br /><em>the brown roof.</em></h1>
          <p>Stories forged for thunder &amp; ink.</p>
        </div>
        <div className="roof-entry-scene" aria-hidden="true">
          <div className="roof-entry-portal">
            <svg className="longlogo-house" viewBox="60 230 720 560" role="img" aria-label="Brown Roof house with two windows and a central door">
              <circle className="longlogo-sun" cx="674" cy="300" r="82" />
              <g className="longlogo-roof" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                <path d="M118 486 L476 266 L742 425" />
                <path d="M300 484 L500 354 L716 484" />
                <path d="M486 472 L571 407 L686 480" />
                <path d="M145 488 L146 776" />
                <path d="M307 488 L305 776" />
                <path d="M486 474 L484 776" />
                <path d="M680 484 L679 776" />
              </g>
              <g className="longlogo-windows" fill="none" stroke="currentColor" strokeLinejoin="miter">
                <rect x="166" y="528" width="112" height="90" />
                <path d="M222 528 V618" />
                <rect x="528" y="528" width="112" height="90" />
                <path d="M584 528 V618" />
              </g>
              <path className="longlogo-ground" d="M20 776 H820" />
              <g className="longlogo-plants" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                <path d="M128 776 C116 749 118 720 132 696 M128 750 C108 737 101 719 106 703 M128 738 C148 725 155 709 151 692 M128 760 C148 750 159 736 160 719" />
              </g>
              <rect className="longlogo-entry-glow" x="356" y="522" width="92" height="254" />
              <g className="longlogo-door-leaf">
                <rect className="longlogo-door" x="356" y="522" width="92" height="254" fill="none" stroke="currentColor" />
                <circle className="longlogo-knob" cx="429" cy="648" r="5" />
              </g>
            </svg>
          </div>
        </div>
        <div className="roof-entry-action">
          <button className="roof-entry-button" type="button" disabled={isOpening} onClick={() => setIsOpening(true)}>
            Enter through the door <ArrowUpRight size={17} aria-hidden="true" />
          </button>
          <span className="roof-entry-hint">Sound off · press to enter</span>
        </div>
      </div>
    </div>
  );
}
