import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
export const metadata = { title: "Kerala Public Service Commission", description: "Recruitment, results, downloads and notices from Kerala PSC." };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
