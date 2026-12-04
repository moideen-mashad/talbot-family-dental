"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Clock3,
  HeartPulse,
  Sparkles,
  Layers3,
  Leaf,
  HeartHandshake,
  CarFront,
  Accessibility,
  ChevronLeft,
  ChevronRight,
  CreditCard,
} from "lucide-react";
import { BookButton, useBookVisit } from "./SiteShell";
import { dentists } from "./dentists";
import Stories from "./Stories";
import FluidFaq from "./FluidFaq";
import ExpandableText from "./ExpandableText";
import { schedule } from "./schedule";

const phone = "tel:+15196730279";

const filters = [
  "All",
  "General",
  "Children's",
  "Whitening",
  "Invisalign®",
  "Emergency",
  "Sedation",
];

const care = [
  {
    name: "General Dentistry",
    photo: "clinic-hero",
    photoAlt: "Inside a treatment room at Talbot Family Dental",
    type: "General",
    description:
      "At Talbot Family Dental we are pleased to offer a range of general dentistry services to help you maintain your oral health. Whether you require a filling for a cavity, need an implant, or are interested in getting dentures, Talbot Family Dental is here for all of your family's dental needs.",
    visit: "General / Restorative Dentistry",
    icon: Tooth,
  },
  {
    name: "Teeth Whitening",
    type: "Whitening",
    description:
      "We know that yellow and discoloured teeth can negatively impact your self-confidence. Understanding the causes of tooth discolouration can help you stay in the know about what it takes to prevent yellowing and to ensure the longevity of your bright smile. We also offer in office or take-home whitening treatments.",
    visit: "Teeth Whitening",
    icon: Sparkles,
  },
  {
    name: "Invisalign®",
    type: "Invisalign®",
    description:
      "With the help of custom aligner trays, each made specifically to fit the size and shape of your teeth, and designed to help you achieve your personal smile goals, Invisalign can adjust, straighten and close gaps to give you that smile that you've always wanted. Depending on the complexity of your case, you could complete your treatment in as little as 6 months. But you will start seeing results in a matter of weeks.",
    visit: "Invisalign®",
    icon: Layers3,
  },
  {
    name: "Sedation Dentistry",
    type: "Sedation",
    description:
      "Does the thought of visiting the dentist make you nervous? Talbot Family Dental offers sedation options for anxious patients to help make your visit to the dentist less stressful and more relaxing.",
    visit: "Sedation Dentistry",
    icon: Leaf,
  },
  {
    name: "Emergency Dentistry",
    type: "Emergency",
    description:
      "If you have experienced a dental emergency or have received an injury to the mouth, it is important to get looked at by a dental professional as soon as possible. We offer same day appointments and after-hours emergency contact to help treat your dental emergencies.",
    visit: "Emergency Dentistry",
    icon: HeartPulse,
  },
  {
    name: "Children's Dentistry",
    photo: "child-care",
    photoAlt: "A child visiting Talbot Family Dental",
    type: "Children's",
    description:
      "At Talbot Family Dental, we offer services to treat the whole family. We know you and your family require convenient and flexible hours to ensure you can get the treatment you require which is why we offer two evenings a week. We start checkups and cleanings on children as young as 1 year old.",
    visit: "Children's Dentistry",
    icon: HeartHandshake,
  },
];

const homeFaqs = [
  [
    "How often should I come in for a teeth cleaning?",
    "The frequency recommended is individualized. After the initial exam and cleaning, the dentist or hygienist will suggest a time frame best suited to benefit your specific needs. Regular dental check-up, and cleanings prevent gum disease and allow us to spot potential problems before they become serious.",
  ],
  [
    "As a new patient, can I come in for a cleaning without an exam?",
    "Yes new patients can come in for a cleaning without an exam. However, it is strongly encouraged for the benefit of your oral health to receive an exam with your cleaning as it allows us to take x-rays and diagnose cavities and/or other issues that cannot be seen by simply looking in the mouth. That being said, if the patient chooses to receive a cleaning without an exam, we do require a signature on a liability release form stating that the patient acknowledges that they are going against medical advice and are responsible for any dental or health related issues that may occur as a result of this.",
  ],
  [
    "How much does cosmetic dentistry cost?",
    "The cost of cosmetic dental treatment varies from patients needs, to procedures offered. While many cosmetic treatments, such as tooth whitening, are relatively inexpensive, more involved procedures, such as porcelain veneers, and Invisalign incur higher costs but tend to produce longer-lasting, highly attractive results. After the consultation appointment has been completed, a personal estimate will be given, and an approval request will be sent to your insurance company.",
  ],
  [
    "How can I get a whiter smile?",
    "At Talbot Family Dental we offer in-office Zoom whitening as well as take-home whitening. If tooth whitening is not an option in your particular case, you may be a better candidate for obtaining a whiter smile via dental bonding, veneers, or crowns. Ask our dentists for more information on your individualized case.",
  ],
];

const hours = Object.fromEntries(schedule.map((d) => [d.day, d.label]));

function Tooth({ size = 28, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20 8c-5-3-10-3-13 1-4 5-1 13 2 20 2 5 4 7 6 1 1-4 3-10 5-10s4 6 5 10c2 6 4 4 6-1 3-7 6-15 2-20-3-4-8-4-13-1Z" />
      <path d="M15 7c2 0 4 1 7 3" />
    </svg>
  );
}

function Label({ children }) {
  return (
    <div className="label">
      <span />
      {children}
    </div>
  );
}

export default function Home() {
  const setBooking = useBookVisit();
  const [filter, setFilter] = useState("All");
  const [dentist, setDentist] = useState(0);
  const [today, setToday] = useState("");
  const swipeStartX = useRef(null);

  useEffect(() => {
    const update = () =>
      setToday(
        new Intl.DateTimeFormat("en-CA", {
          timeZone: "America/Toronto",
          weekday: "long",
        }).format(new Date()),
      );
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <main id="main">
      <section className="hero-stage">
        <div className="wrap hero">
          <div className="hero-copy">
            <Label>Talbot Family Dental · London, ON</Label>
            <h1>
              Healthy Smiles
              <br />
              for the <em>Whole Family!</em>
            </h1>
            <p>
              Serving the London community at 798 Talbot St. Free on-site
              parking available off Talbot St. By appointment only.
            </p>
            <div className="hero-actions">
              <BookButton open={setBooking}>Book Now</BookButton>
              <Link className="secondary" href="/services">
                Our Services
              </Link>
            </div>
            <Link className="team-trust" href="/meet-the-team">
              <span className="portraits">
                {dentists.map((d) => (
                  <Image
                    key={d[2]}
                    src={"/images/" + d[2] + ".jpg"}
                    alt=""
                    width={40}
                    height={40}
                  />
                ))}
              </span>
              <span>
                <strong>Meet The Team</strong>
                <small>Dr. Kliman, Dr. Gorman &amp; Dr. Gula</small>
              </span>
            </Link>
          </div>
          <div className="hero-frame">
            <Image
              src="/images/consultation.jpg"
              alt="A clinician discussing a dental scan with a patient at Talbot Family Dental"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
              priority
            />
            <div className="quick">
              <div className="quick-title">
                <span className="round-icon">
                  <Clock3 size={18} />
                </span>
                <div>
                  <small>Today’s hours</small>
                  <strong>{today ? hours[today] : "By Appointment Only"}</strong>
                </div>
              </div>
              <div className="quick-row">
                <MapPin />
                798 Talbot St., London, ON
              </div>
              <a className="quick-row" href={phone}>
                <HeartPulse />
                Call 519-673-0279
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="amenities">
        <div className="wrap">
          <span>
            <CarFront />
            Free On-site Parking
          </span>
          <span>
            <Accessibility />
            Wheelchair Accessible
          </span>
          <span>
            <Clock3 />
            Flexible Hours
          </span>
          <span>
            <HeartHandshake />
            Gentle Dental Experience
          </span>
        </div>
      </div>

      <section className="wrap block" id="treatments">
        <Label>Our Services</Label>
        <div className="section-intro">
          <h2>
            Providing Everything <em>You Need.</em>
          </h2>
          <p>
            Variety of dental services under one roof,
            <br className="desktop" /> with patient-first comprehensive
            dentistry.
          </p>
        </div>
        <div className="chips" aria-label="Treatment categories">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="cards" aria-live="polite">
          {care
            .filter((s) => filter === "All" || s.type === filter)
            .map(
              ({
                name,
                description,
                type,
                visit,
                photo,
                photoAlt,
                icon: Icon,
              }) => (
                <article
                  className={photo ? "care-card photo-card" : "care-card"}
                  key={name}
                >
                  {photo && (
                    <div className="treatment-photo">
                      <Image
                        src={"/images/" + photo + ".jpg"}
                        alt={photoAlt}
                        fill
                        sizes="(max-width: 520px) 90vw, 20vw"
                      />
                    </div>
                  )}
                  <div className="card-body">
                    <div className="card-top">
                      <span className="care-icon">
                        <Icon size={28} strokeWidth={1.45} />
                      </span>
                      <small>{type}</small>
                    </div>
                    <h3>{name}</h3>
                    <ExpandableText text={description} lines={3} threshold={145} />
                    <div className="card-foot">
                      {type === "Emergency" ? (
                        <a className="urgent-call" href={phone}>
                          <Phone size={14} />
                          Call 519-673-0279
                        </a>
                      ) : (
                        <small>
                          <Clock3 size={14} />
                          By Appointment Only
                        </small>
                      )}
                      <button
                        type="button"
                        aria-label={"Book Now: " + name}
                        onClick={() => setBooking(visit)}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </article>
              ),
            )}
        </div>
      </section>

      <aside className="price-bar wrap" aria-labelledby="pricing-title">
        <div>
          <CreditCard size={26} />
          <h2 id="pricing-title">Payment Info</h2>
        </div>
        <p>
          <strong>Insurance Policy</strong>We file most insurance claims as a
          courtesy for you at no cost.
        </p>
        <p>
          <strong>Free Personal Estimate</strong>Provided if additional
          treatment is diagnosed at your initial exam.
        </p>
        <Link className="primary price-bar-link" href="/booking#payment">
          Payment Information
        </Link>
      </aside>

      <section className="team-section" id="team">
        <div
          className="wrap team-layout"
          style={{ "--slide": dentist }}
          onPointerDown={(e) => {
            swipeStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (swipeStartX.current == null) return;
            const dx = e.clientX - swipeStartX.current;
            swipeStartX.current = null;
            if (Math.abs(dx) > 40) {
              setDentist((prev) =>
                dx < 0
                  ? (prev + 1) % dentists.length
                  : (prev + dentists.length - 1) % dentists.length,
              );
            }
          }}
        >
          <div className="doctor-photo">
            <div className="doctor-photo-track">
              {dentists.map((d, i) => (
                <div
                  className="doctor-photo-slide"
                  key={d[2]}
                  data-active={i === dentist}
                >
                  <Image
                    src={"/images/" + d[2] + ".jpg"}
                    alt={"Dr. " + d[0]}
                    fill
                    sizes="(max-width:768px) 90vw, 36vw"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="team-copy-col">
            <Label>Our Team</Label>
            <h2>
              Meet Your <em>Dentists.</em>
            </h2>
            <div className="doctor-info-viewport" aria-live="polite">
              <div className="doctor-info-track">
                {dentists.map((d, i) => (
                  <div
                    className="doctor-info doctor-info-slide"
                    key={d[2]}
                    aria-hidden={i !== dentist || undefined}
                    inert={i !== dentist}
                  >
                    <h3>Dr. {d[0]}</h3>
                    <small>{d[1]}</small>
                    <ExpandableText
                      text={d[4] ? `${d[3]} ${d[4]}` : d[3]}
                      lines={4}
                      threshold={220}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="switcher">
              <button
                type="button"
                aria-label="Previous dentist"
                onClick={() =>
                  setDentist((dentist + dentists.length - 1) % dentists.length)
                }
              >
                <ChevronLeft />
              </button>
              <div
                className="slide-dots"
                role="tablist"
                aria-label="Choose dentist"
              >
                {dentists.map((d, i) => (
                  <button
                    key={d[2]}
                    type="button"
                    role="tab"
                    className="slide-dot"
                    aria-selected={i === dentist}
                    aria-label={`Show Dr. ${d[0]}`}
                    data-active={i === dentist}
                    onClick={() => setDentist(i)}
                  />
                ))}
              </div>
              <span>
                {dentist + 1} / {dentists.length}
              </span>
              <button
                type="button"
                aria-label="Next dentist"
                onClick={() => setDentist((dentist + 1) % dentists.length)}
              >
                <ChevronRight />
              </button>
            </div>
            <p className="comfort">
              <Leaf size={21} />
              Does the thought of visiting the dentist make you nervous? Ask us
              about sedation options for anxious patients.
            </p>
          </div>
        </div>
        <div className="home-team-mobile wrap">
          <Label>Our Team</Label>
          <h2>
            Meet Your <em>Dentists.</em>
          </h2>
          <div
            className="staff-slider-viewport"
            role="region"
            aria-label="Our dentists; scroll horizontally to browse"
            tabIndex={0}
          >
            <div className="staff-slider-track">
              {dentists.map(([name, role, slug, bio, extra]) => (
                <article className="staff-slide-card" key={slug}>
                  <div className="staff-slide-inner">
                    <div className="staff-slide-photo">
                      <Image
                        src={"/images/" + slug + ".jpg"}
                        alt={`Dr. ${name}`}
                        fill
                        sizes="(max-width:640px) 85vw, 340px"
                      />
                    </div>
                    <div className="profile-copy">
                      <span>{role}</span>
                      <h3>Dr. {name}</h3>
                      <ExpandableText
                        text={extra ? `${bio} ${extra}` : bio}
                        lines={3}
                        threshold={150}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <p className="comfort">
            <Leaf size={21} aria-hidden="true" />
            Does the thought of visiting the dentist make you nervous? Ask us
            about sedation options for anxious patients.
          </p>
        </div>
      </section>

      <section className="wrap block new-layout" id="new-patients">
        <div>
          <Label>We Welcome New Patients</Label>
          <h2>
            New to Talbot
            <br />
            <em>Family Dental?</em>
          </h2>
          <p>
            Welcome, it’s a pleasure to meet you! Contact us today to book your
            first appointment or get a free quote.
          </p>
          <BookButton open={setBooking}>Book Now</BookButton>
        </div>
        <div className="faqs">
          {homeFaqs.map(([q, a], i) => (
            <FluidFaq
              key={q}
              question={q}
              answer={a}
              defaultOpen={i === 0}
              iconSize={19}
            />
          ))}
        </div>
      </section>

      <Stories onBook={() => setBooking("New patient exam")} />
    </main>
  );
}
