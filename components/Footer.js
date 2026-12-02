import { phones, email, footerLinks } from "../lib/data";
import SmartLink from "./SmartLink";
export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>Kerala Public Service Commission</h3>
        <p>Thulasi Hills, Pattom Palace P.O.<br />Thiruvananthapuram 695 004, Kerala</p>
        <p>{phones.join(" | ")}</p>
        <a href={"mailto:" + email}>{email}</a>
      </div>
      <div className="flinks">{footerLinks.map(([t, h]) => <SmartLink key={t} href={h}>{t}</SmartLink>)}</div>
      <p className="credit">Contents owned, maintained and updated by Kerala Public Service Commission, State Government of Kerala, India. Site designed and developed by C-DIT.</p>
    </footer>
  );
}
