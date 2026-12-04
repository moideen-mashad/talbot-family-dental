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
    "Before your first visit, complete the New Patient and Transfer of Records forms we send you. Include your insurance information, if applicable.",
  ],
  [
    "Upon Arrival",
    "Bring a current medication list, accepted payment, and your insurance details (ID, plan number, and insurer). Free on-site parking is available off Talbot St., and the office is wheelchair accessible.",
  ],
  [
    "During Your Appointment",
    "Your first visit includes an exam and cleaning, a review of your health history, gum and oral-cancer screenings, and X-rays if needed. We’ll discuss your concerns, recommend a personalized care schedule, and provide a free estimate for any additional treatment.",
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
        intro="To book or change an appointment, call 519-673-0279 or text 226-270-8044. For questions, email admin@798talbotdental.ca."
        photo="clinic-lounge"
        alt="Seating in the clinic waiting room"
      >
        <RequestVisit>Book Now</RequestVisit>
      </InfoHero>
      <div className="wrap guide-layout booking-guide">
        <nav className="guide-index guide-index-card" aria-label="Booking guide">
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

          <section
            className="guide-section booking-office-section"
            aria-labelledby="booking-office-title"
          >
            <h2 id="booking-office-title">Our Office</h2>
            <div
              className="photo-grid three"
              role="region"
              aria-label="Office photos; swipe horizontally for more"
              tabIndex={0}
            >
              {[
                ["reception", "Reception desk at Talbot Family Dental"],
                ["waiting-area", "Clinic waiting area"],
                ["nikki-office", "Reception team member at work"],
              ].map(([src, alt], index) => (
                <div className="grid-photo" key={src}>
                  <Image
                    src={"/images/clinic/" + src + ".webp"}
                    alt={alt}
                    fill
                    sizes="(max-width:700px) 90vw, 22vw"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
              ))}
            </div>
          </section>

          <section id="payment" className="guide-section">
            <h2>Payment Information</h2>
            <p>
              Payment is due at the time of service. We accept cash, Visa,
              Mastercard, Interac debit, cheques, and e-transfers. We submit
              most insurance claims at no cost; reimbursement goes to the plan
              member or office. Please bring your insurance details. Most plans
              cover only part of dental treatment.
            </p>
          </section>

          <section id="changes" className="guide-section">
            <h2>Office Policies</h2>
            <p>
              <strong>Late Policy:</strong> Arriving more than 15 minutes late
              may mean we need to cancel and reschedule your appointment.
            </p>
            <p style={{ marginTop: "12px" }}>
              <strong>Cancellation Policy:</strong> Please give at least two
              business days’ notice to change an appointment, or four business
              days for a half- or full-day visit. Short-notice cancellations
              may incur a fee.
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
              Call, text, or email us to book or change an appointment.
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
