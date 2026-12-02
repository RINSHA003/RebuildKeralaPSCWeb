import Link from "next/link";
import { phones, email } from "../../lib/data";
import SectionAnim from "../../components/SectionAnim";
export const metadata = { title: "Contact | Kerala PSC" };
export default function Contact() {
  return (
    <SectionAnim>
      <main className="block">
        <p className="crumb"><Link href="/">Home</Link> / Contact</p>
        <h1 className="page-h"><span className="line"><span className="page-title">Contact us</span></span></h1>
        <div className="items">
          <div className="item"><span>Thulasi Hills, Pattom Palace P.O., Thiruvananthapuram 695 004, Kerala</span></div>
          {phones.map((p) => <a className="item" key={p} href={"tel:" + p.replace(/-/g, "")}><span>{p}</span><span className="arrow">↗</span></a>)}
          <a className="item" href={"mailto:" + email}><span>{email}</span><span className="arrow">↗</span></a>
        </div>
      </main>
    </SectionAnim>
  );
}
