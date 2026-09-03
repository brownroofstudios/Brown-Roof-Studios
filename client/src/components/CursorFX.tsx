import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CursorFX() {
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = glow.current;
    if (!node || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (event: PointerEvent) => gsap.to(node, { left: event.clientX, top: event.clientY, opacity: 1, duration: .42, ease: "power3.out" });
    const leave = () => gsap.to(node, { opacity: 0, duration: .32, ease: "power2.out" });
    const enter = () => gsap.to(node, { opacity: 1, duration: .22, ease: "power2.out" });
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);
    return () => { window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("mouseleave", leave); document.documentElement.removeEventListener("mouseenter", enter); };
  }, []);
  return <div className="cursor-glow" ref={glow} aria-hidden="true" />;
}
