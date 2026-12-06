/* Style note: replaces the old hand-drawn house sketch with a bolt-of-thunder light cue —
   a glow zooms in, flashes, and dissolves straight into the homepage. Click/tap or any key skips it. */
import { useEffect, useState } from "react";

export default function IntroGlow() {
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    if (!shouldRender) return;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const totalDuration = reduceMotion ? 50 : 2600;
    const timeout = window.setTimeout(() => setShouldRender(false), totalDuration);

    const skip = () => setShouldRender(false);
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      window.clearTimeout(timeout);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  return (
    <div className="intro-glow" role="dialog" aria-modal="true" aria-label="Brown Roof Studios intro">
      <div className="intro-glow-flash" aria-hidden="true" />
      <div className="intro-glow-core" aria-hidden="true" />
      <div className="intro-glow-copy">
        <span>Our myths, our heroes, our ink.</span>
        <strong>Brown Roof Studios</strong>
        <small>Tap anywhere to come in</small>
      </div>
    </div>
  );
}
