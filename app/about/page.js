import Link from "next/link";
import { aboutText, aboutLinks } from "../../lib/data";
import SmartLink from "../../components/SmartLink";
import SectionAnim from "../../components/SectionAnim";

export const metadata = { title: "About us | Kerala PSC" };

export default function About() {
  return (
    <SectionAnim>
      <main className="block">
        <p className="crumb"><Link href="/">Home</Link> / About</p>
        <h1 className="page-h"><span className="line"><span className="page-title">About us</span></span></h1>
        <div className="about">
          <div className="about-img item">
            {/* Official photo of the Commission building */}
            <img src="https://www.keralapsc.gov.in/sites/default/files/gbb-uploads/pscimage-9zsoze.jpg" alt="Kerala Public Service Commission building, Pattom" />
          </div>
          <p className="about-text item">{aboutText}</p>
        </div>
        <h2 style={{ marginTop: 56 }}>Know the Commission</h2>
        <div className="items">
          {aboutLinks.map(([t, h]) => (
            <SmartLink className="item" key={t} href={h}>
              <span>{t}</span><span className="arrow" aria-hidden="true">↗</span>
            </SmartLink>
          ))}
        </div>
      </main>
    </SectionAnim>
  );
}
