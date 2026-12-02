"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
export default function SectionAnim({ children }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".page-title", { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: "power3.out" });
      gsap.fromTo(".item", { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.05, delay: 0.2, ease: "power3.out" });
    });
  }, { scope: ref });
  return <div ref={ref}>{children}</div>;
}
