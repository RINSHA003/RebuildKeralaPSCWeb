export const BASE = "https://www.keralapsc.gov.in";
export const phones = ["0471-2546400", "0471-2546401", "0471-2447201", "0471-2444428", "0471-2444438"];
export const email = "kpsc.psc@kerala.gov.in";
const u = (p) => BASE + "/" + p;

export const sections = [
  { slug: "about", title: "About us", desc: "The Commission, its orders, tenders and judgements.", items: [
    ["About KPSC", "/about"], ["Important Orders / Circulars", u("important-orders-circulars")], ["Tenders", u("tender")],
    ["Authorised Signatory", u("sites/default/files/inline-files/authorised-signatory-1.pdf")], ["Judgements related to PSC", u("judgements-related-psc")] ] },
  { slug: "downloads", title: "Downloads", desc: "Certificate formats, answer keys, question papers and reports.", items: [
    ["Certificate Formats", u("certificateformat")], ["Answer Key - OMR Exams", u("answerkey_omrexams")], ["Answer Key - Online Exam", u("answerkey_onlineexams")],
    ["Previous Question Papers", u("previous-question-papers")], ["Question paper for Descriptive Examinations", u("question-paper-descriptive-exam")], ["Annual Report", u("annual-report")] ] },
  { slug: "recruitment", title: "Recruitment", desc: "Notifications, schedules, syllabus and tests.", items: [
    ["Notifications", u("notifications")], ["Exam Schedule", u("examinations")], ["Interview Schedule", u("interviews")], ["Postwise Syllabus", u("syllabus1")],
    ["Physical Efficiency Tests", u("physical-efficiency-test")], ["Practical Test", u("practicaltest")], ["Status of Posts", "https://psc.kerala.gov.in/status/"], ["OTV Schedule and Driving Test", u("otv-schedule-and-driving-test")] ] },
  { slug: "results", title: "Results", desc: "Short lists, ranked lists, advice and exam marks.", items: [
    ["Short Lists", u("shortlists")], ["Ranked List", u("rankedlist")], ["Addendum Erratum", u("addendum-erratum")], ["Details of Advice", u("status_of_advice")],
    ["Exam Marks", "https://psc.kerala.gov.in/onlinereact/"], ["Rechecking Of Answerscript", u("rechecking-answerscript")] ] },
  { slug: "must-know", title: "Must Know", desc: "Instructions, rules and facts every candidate should read.", items: [
    ["Candidates Registration", u("registration-thrown-out-candidates")], ["Expression of Interest for Engineering Colleges", u("expression-interest-engineering-colleges")],
    ["Award of Weightage", u("award-weightage")], ["Instruction regarding Scribe", u("instruction-regarding-scribe")], ["Instructions to Candidate", u("instruction-candidates")],
    ["Tips to Applicants", u("tips-applicants")], ["Doubts and facts", u("doubts-and-facts")], ["Qualifications", u("qualifications")], ["OTR Instructions", u("otr-instructions-candidates")],
    ["Instructions to Chief Superintendent", u("instructions-chief-superintendent-forms")], ["Confirmation-procedures", u("confirmation-procedures")], ["General Conditions", u("general-conditions")],
    ["Kerala Administrative Service", u("kerala-administrative-service")], ["PSC Examination updates", u("psc-examination-updates")], ["TYPE 1 DIABETIC MANUAL", u("type-1-diabetic-manual")],
    ["Procedure for Interview Date Change Requests", u("procedure-interview-date-change-requests")] ] },
  { slug: "more-links", title: "More links", desc: "Offices, reservation rules and candidate lists.", items: [
    ["District Offices", u("district-offices-addresstelephone")], ["OTR Instructions", u("otr-instructions-candidates")], ["Instruction Regarding Photo", u("instruction-regarding-photo")],
    ["Online Examination Video", "https://www.youtube.com/watch?v=GXGgE8h6t40"], ["Rules for Reservation", u("rules-reservation")], ["Cancellation of Advice", u("cancellation-advice")],
    ["Time for Joining duty", u("time-joining-duty")], ["Related Websites", u("related-websites")], ["Reporting Vacancies", u("proforma-reporting-vacancies")],
    ["Selection Pending for want", u("selection-pending-want")], ["List of Debarred Candidates", u("list-debarred-candidates")],
    ["List of SC - ST - OBC Communities", u("list-scheduled-castes-kerala-state")], ["Instruction To Candidates", u("instruction-candidates")] ] },
];

export const announcements = [
  ["Medical Certificate - Women Civil Excise Officer (Trainee), 2nd NCA - Muslim, Kerala Excise and Prohibition Department, Idukki", u("sites/default/files/inline-files/FORM%20OF%20MEDICAL%20CERTIFICATE%20-WOMAN%20%20CIVIL%20EXCISE%20OFFICER%20%28TRAINEE%29.pdf")],
  ["Medical Certificate - Civil Excise Officer (Trainee) Part I - Direct (Cat No.564/2025), Kerala Excise and Prohibition Department", u("sites/default/files/inline-files/FORM%20OF%20MEDICAL%20CERTIFICATE%20-%20CIVIL%20EXCISE%20OFFICER%20%28TRAINEE%29_0.pdf")],
  ["Date Extended - Forest Watcher (SR) - Forest & Wildlife (Cat.No.97/2026)", u("sites/default/files/inline-files/ariyippu-97-26.pdf")],
  ["Interview - Assistant Professor in Community Medicine & Medical Gastroenterology - Medical Education (Cat.No.812/2025 & 895/25)", u("sites/default/files/inline-files/inter-812-895-25.pdf")],
  ["OMR Exam / Online Exam - date change (Cat.No.187/25, 188/25, 451-453/25 & 629/25)", u("sites/default/files/inline-files/scrolling-date%20change.pdf")],
];

export const quick = [
  ["One Time Registration", "https://thulasi.psc.kerala.gov.in/thulasi"], ["Notifications", u("notifications")],
  ["How to Apply", u("otr-instructions-candidates")], ["Status of Advice", "https://psc.kerala.gov.in/status/"],
  ["Ranked List", u("rankedlist")], ["Short Lists", u("shortlists")], ["Latest updates", u("latest")], ["PSC Bulletin", "https://pscbulletin.kerala.gov.in/"],
];

export const footerLinks = [["Sitemap","sitemap"],["Screen Reader","screen-reader-access"],["Terms and Condition","terms-and-condition"],["Disclaimer","disclaimer"],["Help","help"],["Glossary","glossary"],["Copyright","copyright"],["Privacy Policy","privacy-policy"],["Hyperlinking Policy","hyperlinking-policy"],["Visit Old Website","old-website-temporarily-shutdown"]].map(([t,p])=>[t,u(p)]);

export const aboutText = "The Kerala Public Service Commission is a body created by the Constitution of India. The Commission advise the Government on all matters relating to civil services referred to it under Article 320 (3) of the Constitution and publish notifications inviting applications for selection to various posts as per the requisitions of the appointing authorities, conduct written test and/or practical tests, physical efficiency test and interview, prepare ranked list based on the performance of the candidates and advise candidates for appointment strictly based on their merit and observing the rules of reservation as and when vacancies are reported. The Head Office of the Kerala Public Service Commission is situated at Pattom, Thiruvananthapuram, the State Capital.";
export const aboutLinks = [
  ["Performance at a glance", u("index.php/performance-glance")], ["Present Commission", u("index.php/present-commission")],
  ["Former Chairmen & Members", u("index.php/former-chairmen-members")], ["History", u("index.php/history")],
  ["Constitution Provision", u("index.php/constitutional-provision")], ["Duties and Functions", u("index.php/duties-and-functions")],
  ["Establishment", u("index.php/establishment")], ["Positions under the Constitution", u("index.php/provisions-under-constitutions")],
  ["Regulations", u("index.php/sites/default/files/gbb-uploads/regulation.pdf")], ["Rules of Procedure", u("index.php/rules-procedure")],
  ["Additional Functions", u("index.php/node/147")], ["Legal Retainer", u("legal-retainer")],
];

function local(h) {
  if (!h.startsWith(BASE + "/") || h.includes("/sites/default/files")) return h;
  const path = h.slice(BASE.length + 1).replace(/^index\.php\//, "");
  return path ? "/p/" + path : "/";
}
const fix = (arr) => arr.forEach((a) => { a[1] = local(a[1]); });
sections.forEach((s) => fix(s.items));
fix(aboutLinks); fix(quick); fix(footerLinks);
