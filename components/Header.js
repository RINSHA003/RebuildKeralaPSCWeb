"use client";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SmartLink from "./SmartLink";
import { BASE, phones, email, sections } from "../lib/data";

const main = sections.filter((s) => s.slug !== "more-links");

export default function Header() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () =>
      gsap.fromTo(".topbar, .nav", { y: -30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" })
    );
  }, { scope: ref });
  return (
    <div ref={ref}>
      <div className="topbar">
        <span>For Enquiry: {phones.join(" | ")}</span>
        <span><a href={"mailto:" + email}>{email}</a> · <a href={BASE}>English</a> · <a href={BASE + "/ml"}>മലയാളം</a></span>
      </div>
      <header className="nav">
        <Link className="logo" href="/"><span className="logo-mark" />Kerala PSC</Link>
        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          {main.map((s) => (
            <div className="has-menu" key={s.slug}>
              <Link href={"/" + s.slug}>{s.title}</Link>
              <div className="menu">
                {s.items.map(([t, href]) => <SmartLink key={t} href={href}>{t}</SmartLink>)}
              </div>
            </div>
          ))}
          <Link href="/contact">Contact</Link>
        </nav>
        <a className="btn dark" href="https://thulasi.psc.kerala.gov.in/thulasi" target="_blank" rel="noreferrer">Register<span className="arrow" aria-hidden="true">↗</span></a>
      </header>
    </div>
  );
}
