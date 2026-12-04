import Link from "next/link";
import Image from "next/image";
import { dentists, teamMembers } from "../dentists";
import { affiliations } from "../schedule";
import ExpandableText from "../ExpandableText";
import InfoHero from "../InfoHero";
import RequestVisit from "../RequestVisit";
import StaffSlider from "./StaffSlider";
import { ExternalLink } from "lucide-react";

export const metadata = {
  title: "Meet The Team | Talbot Family Dental",
  description:
    "Healthy Smiles for the Whole Family. Meet Dr. Adam Kliman, Dr. Erin Gorman, Dr. Marjorie Gula and our caring London dental team.",
};

export default function TeamPage() {
  return (
    <main id="main" className="people-page">
      <InfoHero
        section="Meet The Team"
        title="Healthy Smiles for the Whole Family."
        intro="At Talbot Family Dental, we understand every patient’s dental needs are unique. Our team shares one common goal: to provide excellent care in a friendly and welcoming environment."
        photoSrc="/images/clinic/care-team.webp"
        alt="The caring team at Talbot Family Dental"
      >
        <RequestVisit>Book Now</RequestVisit>
      </InfoHero>

      <div className="wrap">
        <section aria-label="Our dentists" className="profiles">
          {dentists.map(([name, role, slug, bio, extra]) => (
            <article key={slug}>
              <div className="profile-image">
                <Image
                  src={"/images/" + slug + ".jpg"}
                  alt={"Dr. " + name}
                  fill
                  sizes="(max-width:700px) 92vw, 32vw"
                />
              </div>
              <div className="profile-copy">
                <span>{role}</span>
                <h2>Dr. {name}</h2>
                <ExpandableText
                  text={extra ? `${bio} ${extra}` : bio}
                  lines={4}
                  threshold={200}
                />
              </div>
            </article>
          ))}
        </section>

        <section className="staff-section">
          <h2>Alongside your dentist</h2>
          <StaffSlider members={teamMembers} />
        </section>

        <section className="staff-section">
          <h2>Our Clinic</h2>
          <div
            className="photo-grid three"
            role="region"
            aria-label="Our clinic photos; scroll horizontally to browse"
            tabIndex={0}
          >
            {[
              ["team-group", "The Talbot Family Dental team"],
              ["dentist-group", "Our dentists"],
              ["team-portrait", "Team portrait"],
            ].map(([src, alt]) => (
              <div className="grid-photo" key={src}>
                <Image
                  src={"/images/clinic/" + src + ".webp"}
                  alt={alt}
                  fill
                  sizes="(max-width:700px) 90vw, 32vw"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="staff-section">
          <h2>Professional Affiliations</h2>
          <ul className="affiliations">
            {affiliations.map(({ src, alt, href }) => (
              <li key={alt}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${alt} (opens in a new tab)`}
                >
                  <Image src={src} alt="" width={160} height={80} />
                  <span>{alt}</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <Link className="primary guide-cta" href="/booking">
          Book Now
        </Link>
      </div>
    </main>
  );
}
