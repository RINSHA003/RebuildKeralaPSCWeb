import Link from "next/link";
import { notFound } from "next/navigation";
import { sections } from "../../lib/data";
import SmartLink from "../../components/SmartLink";
import SectionAnim from "../../components/SectionAnim";

export const generateStaticParams = () => sections.filter((s) => s.slug !== "about").map((s) => ({ section: s.slug }));
export const generateMetadata = ({ params }) => ({ title: (sections.find((s) => s.slug === params.section)?.title || "") + " | Kerala PSC" });

export default function Section({ params }) {
  const s = sections.find((x) => x.slug === params.section && x.slug !== "about");
  if (!s) notFound();
  return (
    <SectionAnim>
      <main className="block">
        <p className="crumb"><Link href="/">Home</Link> / {s.title}</p>
        <h1 className="page-h"><span className="line"><span className="page-title">{s.title}</span></span></h1>
        <p className="hero-sub">{s.desc}</p>
        <div className="items">
          {s.items.map(([t, h]) => (
            <SmartLink className="item" key={t} href={h}>
              <span>{t}</span><span className="arrow" aria-hidden="true">↗</span>
            </SmartLink>
          ))}
        </div>
      </main>
    </SectionAnim>
  );
}
