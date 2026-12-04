import Image from "next/image";
import { ChevronDown } from "lucide-react";
import InfoHero from "../InfoHero";
import RequestVisit from "../RequestVisit";
import { footerHours } from "../schedule";

export const metadata = {
  title: "Booking | Talbot Family Dental",
  description:
    "How to Book, New Patient Information, Payment Information and Office Policies at Talbot Family Dental in London, ON.",
};

const visitSteps = [
  [
    "Prior To Your Appointment",
    "We will send out the following, and request that they be filled out and returned prior to your first appointment. This information assists in providing the best care possible: New Patient Form, Transfer of Records Form (to transfer your records from previous dental offices, if applicable), and Insurance information (if applicable).",
  ],
  [
    "Upon Arrival",
    "Be sure you bring the following items with you on the day of your first visit: a list of current medications (can be requested from your pharmacy if necessary), a form of accepted payment, and your insurance information (ID, plan number, and insurance carrier if applicable). Free on-site parking is available off Talbot St. and our office is wheelchair accessible.",
  ],
  [
    "During Your Appointment",
    "Initial visits include a dental exam and cleaning, which entails reviewing your dental and medical history, dental health assessment, gum health assessment, oral cancer screening, X-rays if necessary, diagnosing treatment if necessary, and addressing any concerns you may have. After the initial comprehensive exam, all patients will be placed on an individualized checkup and cleaning schedule, and if additional treatment is diagnosed, a free personal estimate will be provided.",
  ],
];

const topics = [
  ["first", "New Patient Info", "First visit"],
  ["payment", "Payment Info", "Payment"],
  ["changes", "Office Policies", "Policies"],
  ["hours", "Hours", "Hours"],
  ["reach", "How to Book", "Contact"],
];

export default function BookingPage() {
  return (
    <main id="main" className="booking-page">
      <InfoHero
        section="Booking"
        title="Booking Information"
        intro="To schedule or cancel an appointment, or to inquire about any specific information please call 519-673-0279, text 226-270-8044, or email admin@798talbotdental.ca."
        photo="clinic-lounge"
        alt="Seating in the clinic waiting room"
      >
        <RequestVisit>Book Now</RequestVisit>
      </InfoHero>
      <div className="wrap guide-layout booking-guide">
        <nav className="guide-index" aria-label="Booking guide">
          <h2>Booking Info</h2>
          {topics.map(([id, label, shortLabel]) => (
            <a key={id} href={"#" + id}>
              <span className="booking-desktop-label">{label}</span>
              <span className="booking-mobile-label">{shortLabel}</span>
            </a>
          ))}
        </nav>
        <div>
          <section id="first" className="guide-section">
            <h2>New Patient Information</h2>
            <ol className="visit-steps">
              {visitSteps.map(([title, body]) => (
                <li key={title}><h3>{title}</h3><p>{body}</p></li>
              ))}
            </ol>
            <div className="booking-checklist">
              {visitSteps.map(([title, body]) => (
                <details key={title} name="first-visit-steps">
                  <summary>{title}<ChevronDown size={18} aria-hidden="true" /></summary>
                  <p>{body}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="guide-section" aria-label="Our office">
            <div className="photo-grid three">
              {[
                ["reception", "Reception desk at Talbot Family Dental"],
                ["waiting-area", "Clinic waiting area"],
                ["nikki-office", "Reception team member at work"],
              ].map(([src, alt]) => (
                <div className="grid-photo" key={src}>
                  <Image
                    src={"/images/clinic/" + src + ".webp"}
                    alt={alt}
                    fill
                    sizes="(max-width:700px) 80vw, 22vw"
                  />
                </div>
              ))}
            </div>
          </section>

          <section id="payment" className="guide-section">
            <h2>Payment Information</h2>
            <p>
              Please note payment is expected at the time of service. Accepted
              forms of payment include Cash, Visa and Mastercard, Interac debit,
              Cheques, and E-transfers. We file most insurance claims as a
              courtesy for you at no cost, and reimbursement will be directed to
              the plan member or office. Please bring your insurance plan
              information with you. Please note that most dental insurances are
              intended to cover some, but not all of the cost of your dental
              care.
            </p>
          </section>

          <section id="changes" className="guide-section">
            <h2>Office Policies</h2>
            <p>
              <strong>Late Policy:</strong> If you arrive more than 15 minutes
              past your scheduled appointment time we reserve the right to
              cancel the appointment and reschedule for an alternate day and
              time.
            </p>
            <p style={{ marginTop: "12px" }}>
              <strong>Cancellation Policy:</strong> Should you need to change a
              scheduled appointment, we would appreciate the courtesy of being
              informed at least two full business days in advance. If your
              appointment is for a half or full day, we require at least four
              business days notice. Short notice cancellations may be subject to
              a fee.
            </p>
          </section>

          <section id="hours" className="guide-section">
            <h2>Hours</h2>
            <div className="booking-page-hours">
              {footerHours.map(([d, h]) => (
                <div className="booking-page-hour-row" key={d}>
                  <strong>{d}</strong>
                  <span>{h}</span>
                </div>
              ))}
              <small>By Appointment Only</small>
            </div>
          </section>

          <section id="reach" className="guide-section contact-panel">
            <h2>How to Book</h2>
            <p style={{ marginBottom: "8px" }}>
              To schedule or cancel an appointment, or to inquire about any
              specific information please call, text, or email us!
            </p>
            <a href="tel:+15196730279">Call 519-673-0279</a>
            <a href="sms:+12262708044">Text 226-270-8044</a>
            <a href="mailto:admin@798talbotdental.ca">
              Email admin@798talbotdental.ca
            </a>
          </section>
        </div>
      </div>
    </main>
  );
}
