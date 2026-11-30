import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function useAcercaMotion() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-hero-reveal]",
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.14, ease: "power3.out" },
        );
        gsap.utils
          .toArray<HTMLElement>("[data-reveal]")
          .forEach((el) =>
            gsap.fromTo(
              el,
              { y: 28, opacity: 0.2 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                scrollTrigger: { trigger: el, start: "top 92%", once: true },
              },
            ),
          );
        gsap.utils
          .toArray<HTMLElement>("[data-step]")
          .forEach((el, index) =>
            gsap.fromTo(
              el,
              { opacity: 0.4 },
              {
                opacity: 1,
                duration: 0.6,
                scrollTrigger: { trigger: el, start: "top 78%" },
                delay: index * 0.08,
              },
            ),
          );
        gsap.fromTo(
          ".timeline-line",
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left",
            scrollTrigger: { trigger: ".timeline", start: "top 85%", end: "bottom 45%", scrub: 1 },
          },
        );
      });
      mm.add("(min-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-photo", {
          y: 35,
          ease: "none",
          scrollTrigger: { trigger: ".home-hero", start: "top top", end: "bottom top", scrub: 1 },
        });
        gsap.fromTo(
          ".story-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top",
            ease: "none",
            scrollTrigger: { trigger: ".story", start: "top 60%", end: "bottom 50%", scrub: 1 },
          },
        );
      });
    }, ref);
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);
  return ref;
}
