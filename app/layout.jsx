import { schedule } from "./schedule";
import { Geist } from "next/font/google";
import "./globals.css";
import "./information.css";
import "./mobile.css";
import "./theme.css";
import SiteShell from "./SiteShell";
import SmoothScroll from "./SmoothScroll";
import PageLoader from "./PageLoader";

export const metadata = {
  title: "Talbot Family Dental | Family Dentistry in London, Ontario",
  description:
    "Meet your London dental team. Explore family dentistry, Invisalign, whitening and urgent care at 798 Talbot Street, and request an appointment.",
};

export const viewport = { viewportFit: "cover" };

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const schema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Talbot Family Dental",
  url: "https://www.talbotfamilydental.ca/",
  telephone: "+15196730279",
  email: "admin@798talbotdental.ca",
  address: {
    "@type": "PostalAddress",
    streetAddress: "798 Talbot Street",
    addressLocality: "London",
    addressRegion: "ON",
    postalCode: "N6A 2V6",
    addressCountry: "CA",
  },
  openingHours: schedule.flatMap((day) => (day.schema ? [day.schema] : [])),
};

export default function Layout({ children }) {
  return (
    <html
      lang="en-CA"
      suppressHydrationWarning
      className={`${geist.className} ${geist.variable}`}
    >
      <head>
        <noscript>
          <style>{".page-preloader { display: none !important; }"}</style>
        </noscript>
        <script dangerouslySetInnerHTML={{ __html:
          'try { if (localStorage.getItem("talbot-theme") === "dark") document.documentElement.dataset.theme = "dark"; } catch {}'
        }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className={geist.className}>
        <PageLoader />
        <SmoothScroll />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
