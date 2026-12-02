"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

import Link from "next/link";
import SmartLink from "../components/SmartLink";
import { BASE, sections, announcements, quick } from "../lib/data";

const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>;

export default function Home() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // One orchestrated page-load sequence
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".badge", { opacity: 0, y: 12, duration: 0.4 })
        .from(".line > span", { yPercent: 110, duration: 0.8, stagger: 0.12 }, "-=0.2")
        .from(".hero-sub, .hero-cta", { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, "-=0.4")
        .from(".panel", { scale: 0.92, opacity: 0, duration: 0.8 }, "-=1")
        .from(".sun", { scale: 0, duration: 0.6, ease: "back.out(2)" }, "-=0.5")
        .from(".float", { scale: 0, opacity: 0, duration: 0.5, stagger: 0.15, ease: "back.out(1.8)" }, "-=0.3");

      // Floating cards loop
      gsap.utils.toArray(".float").forEach((el, i) =>
        gsap.to(el, { y: i % 2 ? 10 : -10, duration: 2 + i * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" })
      );

      // Scroll reveals (elements stay visible until the animation actually starts)
      gsap.fromTo(".card",
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".cards", start: "top 90%", once: true },
        }
      );
      gsap.fromTo(".chip",
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.4, stagger: 0.05,
          immediateRender: false,
          scrollTrigger: { trigger: ".chips", start: "top 98%", once: true },
        }
      );
    });
  }, { scope: root });

  return (
    <div ref={root}>
      <main>
        <section className="hero">
          <div className="hero-text">
            <span className="badge">Kerala Public Service Commission</span>
            <h1>
              <span className="line"><span>Shape Your</span></span>
              <span className="line"><span>Career in Kerala</span></span>
              <span className="line"><span>Public Service</span></span>
            </h1>
            <p className="hero-sub">
              Find recruitment notices, results, downloads and the rules every candidate
              needs to know, all in one place.
            </p>
            <a className="btn dark hero-cta" href="/recruitment">Get started<Arrow /></a>
          </div>

          <div className="panel">
            <div className="sun" />
            <svg className="squiggle" viewBox="0 0 60 60" aria-hidden="true">
              <path d="M5 15 L40 5 M5 30 L50 18 M10 48 L55 32" stroke="#2b7fff" strokeWidth="5" strokeLinecap="round" fill="none" />
            </svg>
            <a className="float f1" href="https://pscbulletin.kerala.gov.in/" target="_blank" rel="noreferrer">
              <small>Announcements</small>E version of PSC Bulletin
            </a>
            <a className="float f2" href="https://thulasi.psc.kerala.gov.in/thulasi/pscbulletin.php" target="_blank" rel="noreferrer">Special Edition Bulletin</a>
            <div className="float f3">
              <small>Thiruvananthapuram</small>Pattom Palace P.O.
            </div>
          </div>
        </section>

        <section className="block">
          <h2>Everything a candidate needs</h2>
          <div className="cards">
            {sections.filter((x) => x.slug !== "more-links").slice(1).map((x) => (
              <Link className="card" key={x.slug} href={"/" + x.slug}>
                <h3>{x.title}</h3>
                <p>{x.desc}</p>
                <span className="btn ghost">Open<Arrow /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="block">
          <h2>Announcements</h2>
          <div className="items">
            {announcements.map(([t, h]) => (
              <a className="item" key={t} href={h} target="_blank" rel="noreferrer"><span>{t}</span><Arrow /></a>
            ))}
          </div>
        </section>

        <section className="block">
          <h2>Quick access</h2>
          <div className="chips">
            {quick.map(([t, h]) => <SmartLink className="chip" key={t} href={h}>{t}</SmartLink>)}
          </div>
          <p style={{marginTop:24}}><Link className="btn ghost" href="/more-links">All more links<Arrow /></Link></p>
        </section>
      </main>

    </div>
  );
}
