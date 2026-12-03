import { schedule } from "./schedule";
import { Geist } from "next/font/google";
import "./globals.css";
import "./information.css";
import SiteShell from "./SiteShell";
import SmoothScroll from "./SmoothScroll";

export const metadata = {
  title: "Talbot Family Dental | Family Dentistry in London, Ontario",
  description:
    "Meet your London dental team. Explore family dentistry, Invisalign, whitening and urgent care at 798 Talbot Street, and request an appointment.",
};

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
      className={`${geist.className} ${geist.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className={geist.className}>
        <SmoothScroll />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
