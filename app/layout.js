import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";
import Motion from "../components/Motion";
import { SITE, NAME, DESC } from "../lib/site";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--f-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-body", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE),
  title: "Funngro | Earn Online as a Teen in India, Paid in UPI",
  description: DESC,
  keywords: ["earn online teen india", "teenlancer", "funngro", "brand campaigns for teens", "upi payout", "gen z earn", "shelancer", "funngro arcade"],
  applicationName: NAME,
  authors: [{ name: NAME }],
  creator: NAME,
  publisher: NAME,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { title: "Funngro | Earn Online as a Teen in India", description: DESC, type: "website", locale: "en_IN", siteName: NAME, url: "/" },
  twitter: { card: "summary_large_image", site: "@Funngro", title: "Funngro | Earn Online as a Teen in India", description: DESC },
};
export const viewport = {
  width: "device-width", initialScale: 1, viewportFit: "cover",
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f4f1e8" }, { media: "(prefers-color-scheme: dark)", color: "#080b09" }],
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE}/#org`, name: NAME, url: SITE, logo: `${SITE}/icon`, sameAs: ["https://twitter.com/Funngro"] },
    { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE, name: NAME, inLanguage: "en-IN", publisher: { "@id": `${SITE}/#org` } },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <noscript><style>{".rv.pre{opacity:1!important;transform:none!important}"}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <div id="glow" />
        <Nav />
        <main id="main">{children}</main>
        <div className="wrap">
          <footer>
            <span>© 2026 Funngro. Earn online as a teen in India.</span>
            <span>Teenlancer · Shelancer · Funngro Arcade</span>
          </footer>
        </div>
        <Motion />
      </body>
    </html>
  );
}
