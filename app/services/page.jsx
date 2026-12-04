import InfoHero from "../InfoHero";
import RequestVisit from "../RequestVisit";
import ServicesExplorer from "./ServicesExplorer";

export const metadata = {
  title: "Services | Talbot Family Dental",
  description:
    "Providing Everything You Need. Explore all 18 dental treatments at Talbot Family Dental in London, Ontario.",
};

export default function Services() {
  return (
    <main id="main" className="services-page">
      <InfoHero
        section="Services"
        title="Providing Everything You Need"
        intro="For financial information regarding any treatments please see our payment information or contact us at 519-673-0279, text 226-270-8044, or email admin@798talbotdental.ca."
        photo="services/general-restorative"
        alt="Inside a Talbot Family Dental treatment room"
      >
        <RequestVisit>Book Now</RequestVisit>
      </InfoHero>
      <ServicesExplorer />
    </main>
  );
}
