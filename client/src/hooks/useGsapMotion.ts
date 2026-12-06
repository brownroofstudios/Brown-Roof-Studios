import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapMotion(scope: React.RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const root = scope.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const reveal = (element: HTMLElement, from: gsap.TweenVars = {}, to: gsap.TweenVars = {}) => {
        gsap.fromTo(element, { y: 48, opacity: 0, ...from }, { y: 0, opacity: 1, duration: .95, ease: "power3.out", ...to, scrollTrigger: { trigger: element, start: "top 88%", toggleActions: "play none none reverse" } });
      };

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => reveal(element));
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.fromTo(group.children, { y: 42, opacity: 0, rotateX: 5 }, { y: 0, opacity: 1, rotateX: 0, duration: .8, stagger: .11, ease: "power3.out", scrollTrigger: { trigger: group, start: "top 84%", toggleActions: "play none none reverse" } });
      });

      gsap.utils.toArray<HTMLElement>(".content-section").forEach((section) => {
        gsap.fromTo(section, { clipPath: "inset(8% 0 0 0)", opacity: 0 }, { clipPath: "inset(0% 0 0 0)", opacity: 1, duration: 1.15, ease: "power4.out", scrollTrigger: { trigger: section, start: "top 90%", toggleActions: "play none none reverse" } });
      });

      gsap.utils.toArray<HTMLElement>(".page-intro h1").forEach((title) => {
        gsap.fromTo(title, { y: 70, opacity: 0, skewY: 4, transformOrigin: "left bottom" }, { y: 0, opacity: 1, skewY: 0, duration: 1.15, ease: "power4.out", scrollTrigger: { trigger: title, start: "top 90%", toggleActions: "play none none reverse" } });
      });

      gsap.utils.toArray<HTMLElement>(".home-hero-art, .feature-card").forEach((image) => {
        gsap.fromTo(image, { x: 55, opacity: 0, rotate: 2 }, { x: 0, opacity: 1, rotate: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: image, start: "top 85%", toggleActions: "play none none reverse" } });
      });

      // Reveal the whole card with a lift (no end-state rotation here, so the title/description text
      // underneath stays upright — only the cover-art stack below carries the comic-book tilt via CSS).
      gsap.utils.toArray<HTMLElement>(".comic-book").forEach((book, index) => {
        gsap.fromTo(book, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: index * .05, ease: "back.out(1.15)", scrollTrigger: { trigger: book, start: "top 86%", toggleActions: "play none none reverse" } });
      });

      gsap.utils.toArray<HTMLElement>(".gallery-project-row").forEach((row, index) => {
        gsap.fromTo(row, { x: 70, opacity: 0 }, { x: 0, opacity: 1, duration: .8, delay: index * .035, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 90%", toggleActions: "play none none reverse" } });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        gsap.to(element, { yPercent: -12, scale: 1.04, ease: "none", scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 1.2 } });
      });

      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((element) => {
        gsap.fromTo(element, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 1.25, ease: "power4.out", scrollTrigger: { trigger: element, start: "top 88%", toggleActions: "play none none reverse" } });
      });
    }, root);
    return () => ctx.revert();
  }, deps);
}
