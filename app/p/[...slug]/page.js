import Link from "next/link";
import * as cheerio from "cheerio";
import { BASE } from "../../../lib/data";
import SectionAnim from "../../../components/SectionAnim";

export const revalidate = 3600;

async function load(path) {
  const url = `${BASE}/${path}`;
  try {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; KPSC-rebuild)" }, next: { revalidate: 3600 } });
    if (!res.ok) return { url };
    const $ = cheerio.load(await res.text());
    const title = $("h1").first().text().trim() || $("title").text().split("|")[0].trim();
    let c = null;
    for (const sel of ["#block-system-main", ".region-content", "main", "[role=main]", "#main-content", ".main-container"]) {
      const el = $(sel).first();
      if (el.length && el.text().trim().length > 100) { c = el; break; }
    }
    if (!c) return { url, title };
    c.find("script,style,nav,form,iframe,.breadcrumb,h1,.visually-hidden,.skip-link").remove();
    c.find("*").each((_, el) => {
      for (const a of Object.keys(el.attribs || {})) if (a.startsWith("on") || a === "style" || a === "width" || a === "height") $(el).removeAttr(a);
    });
    c.find("a[href]").each((_, el) => {
      try {
        const u = new URL($(el).attr("href"), url);
        if (u.origin === BASE && !u.pathname.includes("/sites/default/files")) {
          $(el).attr("href", "/p/" + u.pathname.replace(/^\/(index\.php\/)?/, "") + u.search);
        } else {
          $(el).attr("href", u.href).attr("target", "_blank").attr("rel", "noreferrer");
        }
      } catch {}
    });
    c.find("img[src]").each((_, el) => { try { $(el).attr("src", new URL($(el).attr("src"), url).href); } catch {} });
    return { url, title, html: c.html() };
  } catch {
    return { url };
  }
}

const pretty = (s) => decodeURIComponent(s).replace(/[-_]+/g, " ").replace(/^\w/, (m) => m.toUpperCase());

export default async function Page({ params }) {
  const path = params.slug.join("/");
  const { url, title, html } = await load(path);
  const heading = title || pretty(params.slug[params.slug.length - 1]);
  return (
    <SectionAnim>
      <main className="block">
        <p className="crumb"><Link href="/">Home</Link> / {heading}</p>
        <h1 className="page-h"><span className="line"><span className="page-title">{heading}</span></span></h1>
        {html ? (
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <p className="hero-sub">
            This page could not be loaded right now.{" "}
            <a href={url} target="_blank" rel="noreferrer" style={{ color: "var(--blue)" }}>Open it on the official site</a>.
          </p>
        )}
      </main>
    </SectionAnim>
  );
}
