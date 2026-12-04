"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Mail,
  MessageCircle,
  Phone,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import FluidFaq from "../FluidFaq";
import InfoHero from "../InfoHero";

const items = [
  [
    "Dental Hygiene Questions",
    "How often should I come in for a teeth cleaning?",
    "The frequency recommended is individualized. After the initial exam and cleaning, the dentist or hygienist will suggest a time frame best suited to benefit your specific needs. Regular dental check-up, and cleanings prevent gum disease and allow us to spot potential problems before they become serious.",
  ],
  [
    "Dental Hygiene Questions",
    "Is it normal for my gums to bleed when I brush or floss my teeth?",
    "It is fairly common for gums to bleed a little when brushing or flossing, especially if not done frequently. However with prolonged lack of proper hygiene practises this can indicate the beginning stages of gum disease. If left unattended this can lead to receding gums and possible tooth loss.",
  ],
  [
    "New Patient Questions",
    "As a new patient, can I come in for a cleaning without an exam?",
    "Yes new patients can come in for a cleaning without an exam. However, it is strongly encouraged for the benefit of your oral health to receive an exam with your cleaning as it allows us to take x-rays and diagnose cavities and/or other issues that cannot be seen by simply looking in the mouth. That being said, if the patient chooses to receive a cleaning without an exam, we do require a signature on a liability release form stating that the patient acknowledges that they are going against medical advice and are responsible for any dental or health related issues that may occur as a result of this.",
  ],
  [
    "Cosmetic Dentistry Questions",
    "What can cosmetic dentistry do for me?",
    "We want to help you achieve the aesthetically pleasing smile you have been wishing for! Cosmetic dentistry can include everything from whitening your teeth to completely reshaping your smile. If there is anything you wish to change about the appearance of your teeth, chances are cosmetic dentistry can help. We offer the services you require to achieve your oral health goals.",
  ],
  [
    "Cosmetic Dentistry Questions",
    "How much does cosmetic dentistry cost?",
    "The cost of cosmetic dental treatment varies from patients needs, to procedures offered. While many cosmetic treatments, such as tooth whitening, are relatively inexpensive, more involved procedures, such as porcelain veneers, and Invisalign incur higher costs but tend to produce longer-lasting, highly attractive results. After the consultation appointment has been completed, a personal estimate will be given, and an approval request will be sent to your insurance company.",
  ],
  [
    "Whitening Questions",
    "How can I get a whiter smile?",
    "At Talbot Family Dental we offer in-office Zoom whitening as well as take-home whitening. If tooth whitening is not an option in your particular case, you may be a better candidate for obtaining a whiter smile via dental bonding, veneers, or crowns. Ask our dentists for more information on your individualized case.",
  ],
  [
    "Invisalign Questions",
    "Can my gap be closed with Invisalign?",
    "With the help of custom aligner trays, each made specifically to fit the size and shape of your teeth, and designed to help you achieve your personal dental goals, Invisalign allows us to adjust, straighten and close small gaps. Allowing you to make the changes you desire in a shorter amount of time than traditional braces!",
  ],
  [
    "Invisalign Questions",
    "How long does Invisalign treatment take?",
    "Depending on the complexity of your case, and the amount of change you want to make to your smile, you could complete your treatment in as little as 6 months. But you will start seeing results in a matter of weeks.",
  ],
  [
    "Dental Implant Questions",
    "What can be done to replace missing teeth?",
    "Whether you are missing one tooth or a number of teeth, our dentists can help you find the treatment that is right for you. A popular form of tooth replacement are dental implants, which involve the placement of a titanium post as well as a natural-looking fake tooth or crown. Another excellent option is a dental bridge. A dental bridge is utilized to close or ‘bridge’ the gap that is caused by missing teeth. A bridge is permanently cemented to the natural teeth on either side of the gap, or an implant is placed to replace the missing tooth or teeth.",
  ],
  [
    "Dental Implant Questions",
    "What are the minimum and maximum ages for dental implants?",
    "During implant placement, the jawbone should be fully matured. The status of bone development can be confirmed by your dentist. Implants are generally recommended for people of 18 years or above. There is no maximum age limit to receive implant treatment.",
  ],
  [
    "Dental Implant Questions",
    "How long does an implant last?",
    "After the initial healing phase, a properly placed and restored implant supported by healthy oral habits can last a lifetime. However, it is important that you maintain regular dental checkup, and cleanings to ensure long-term success of your implants.",
  ],
  [
    "Dental Implant Questions",
    "Can implants be placed immediately after removing teeth?",
    "Based on the condition of the teeth being extracted and the bone quality and quantity, an implant may be placed immediately after tooth extraction. This is known as immediate implant placement.",
  ],
];

const topics = ["All", ...new Set(items.map((item) => item[0]))];
const shortLabel = {
  All: "All Questions",
  "Dental Hygiene Questions": "Dental Hygiene",
  "New Patient Questions": "New Patients",
  "Cosmetic Dentistry Questions": "Cosmetic Dentistry",
  "Whitening Questions": "Whitening",
  "Invisalign Questions": "Invisalign",
  "Dental Implant Questions": "Dental Implants",
};

const taraReview =
  "After experiencing other dentists in the area, I am very impressed with Talbot Family Dental. With their quick and helpful responses through e-mail, very thorough questions to help understand my situation, and great knowledge of their up-to-date equipment. Miranda, the dental assistant is very kind, knowledgeable of the field, and also helped distract me from my dental anxiety with her humour. Dr. Erin Gorman is compassionate, very knowledgeable and helped correct a previous dentist's efforts to fill a stubborn cavity and I am so happy with the result of the tooth. I am very grateful to have visited!";

export default function Questions() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const [mobilePanel, setMobilePanel] = useState(null);
  const mobileSearchInput = useRef(null);
  const mobilePanelRef = useRef(null);
  const mobilePanelOpener = useRef(null);
  const q = query.trim().toLowerCase();

  const results = items.filter(
    ([cat, q, a]) =>
      (topic === "All" || topic === cat) &&
      [cat, q, a].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  const matchingItems = q
    ? items
        .filter(([cat, question, answer]) =>
          [cat, question, answer].join(" ").toLowerCase().includes(q),
        )
        .slice(0, 6)
    : [];

  function openMobilePanel(panel, opener) {
    mobilePanelOpener.current = opener;
    setMobilePanel(panel);
  }

  function closeMobilePanel() {
    setMobilePanel(null);
  }

  useEffect(() => {
    if (!mobilePanel) {
      if (mobilePanelOpener.current) {
        mobilePanelOpener.current.focus({ preventScroll: true });
        mobilePanelOpener.current = null;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    (mobilePanel === "search"
      ? mobileSearchInput.current
      : mobilePanelRef.current?.querySelector("button"))?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeMobilePanel();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = mobilePanelRef.current?.querySelectorAll(
        'button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobilePanel]);

  return (
    <>
      <InfoHero
        section="FAQ"
        title="Frequently Asked Questions"
        intro="We have answered our most frequently asked questions for your convenience. If you don’t see your question answered, or would like to ask about a dental procedure, please get in touch."
        photoSrc="/images/clinic-lounge.jpg"
        alt="The welcoming lounge at Talbot Family Dental"
      />

      <div className="faq-mobile-toolbar" role="group" aria-label="FAQ controls">
        <button
          type="button"
          className="mobile-services-control"
          aria-label={`Filter questions${topic === "All" ? "" : ` by ${shortLabel[topic] || topic}`}`}
          onClick={(event) =>
            openMobilePanel("filter", event.currentTarget)
          }
        >
          <SlidersHorizontal size={17} aria-hidden="true" />
          <span>Filter</span>
          {topic !== "All" && <span className="mobile-filter-dot" />}
        </button>
        <button
          type="button"
          className="mobile-services-search-trigger"
          aria-label="Search questions"
          onClick={(event) =>
            openMobilePanel("search", event.currentTarget)
          }
        >
          <Search size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="wrap guide-layout">
        <aside className="guide-index guide-index-card">
          <label className="services-search faq-sidebar-search">
            <Search aria-hidden="true" />
            <input
              type="search"
              aria-label="Search frequently asked questions"
              placeholder="Search questions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <h2>Topics</h2>
          <div className="topic-buttons">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
              >
                {shortLabel[t] || t}
              </button>
            ))}
          </div>
        </aside>

        <section className="faq-results">
          <h2>{topic === "All" ? "All Questions" : topic}</h2>
          <p className="faq-count" role="status">
            Showing {results.length} of {items.length} questions
          </p>

          {results.map(([cat, q, a], idx) => (
            <div className="faq-result-card" key={q}>
              <span className="faq-category">{shortLabel[cat] || cat}</span>
              <FluidFaq
                question={q}
                answer={a}
                defaultOpen={idx === 0 && topic === "All" && !query}
                iconSize={18}
              />
            </div>
          ))}

          {!results.length && (
            <div className="faq-empty">
              <p>No questions match your search and selected topic.</p>
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setQuery("");
                  setTopic("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}

          <div className="faq-photo">
            <Image
              src="/images/clinic/office-view.webp"
              alt="Office with a view at Talbot Family Dental"
              fill
              sizes="(max-width:700px) 90vw, 60vw"
            />
          </div>

          <div className="contact-panel">
            <h3>Still Have Questions? Get In Touch Today!</h3>
            <div className="contact-panel-links">
              <a href="tel:+15196730279">
                <Phone size={16} aria-hidden="true" />
                Call 519-673-0279
              </a>
              <a href="sms:+12262708044">
                <MessageCircle size={16} aria-hidden="true" />
                Text 226-270-8044
              </a>
              <a href="mailto:admin@798talbotdental.ca">
                <Mail size={16} aria-hidden="true" />
                Email admin@798talbotdental.ca
              </a>
            </div>
          </div>
        </section>
      </div>

      {mobilePanel === "search" && (
        <div
          className="mobile-services-search-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Search frequently asked questions"
          ref={mobilePanelRef}
        >
          <div className="mobile-services-search-header">
            <label className="mobile-services-search-field">
              <Search size={20} aria-hidden="true" />
              <input
                ref={mobileSearchInput}
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setTopic("All");
                }}
                placeholder="Search questions..."
                aria-label="Search frequently asked questions"
              />
            </label>
            <button type="button" onClick={closeMobilePanel}>
              Cancel
            </button>
          </div>

          <section className="mobile-services-suggestions">
            {q ? (
              <>
                <h2>Matching questions</h2>
                {matchingItems.length ? (
                  <ul>
                    {matchingItems.map(([category, question]) => (
                      <li key={question}>
                        <button
                          type="button"
                          onClick={() => {
                            setQuery(question);
                            setTopic("All");
                            closeMobilePanel();
                          }}
                        >
                          <Search size={16} aria-hidden="true" />
                          <span>
                            <strong>{question}</strong>
                            <small>{shortLabel[category] || category}</small>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No matching questions. Try a different search.</p>
                )}
              </>
            ) : (
              <>
                <h2>Popular topics</h2>
                <div className="mobile-services-suggestion-chips">
                  {topics.slice(1).map((questionTopic) => (
                    <button
                      type="button"
                      key={questionTopic}
                      onClick={() => {
                        setTopic(questionTopic);
                        closeMobilePanel();
                      }}
                    >
                      {shortLabel[questionTopic] || questionTopic}
                    </button>
                  ))}
                </div>
                <h2>Popular questions</h2>
                <div className="mobile-services-suggestion-chips">
                  {[
                    "How often should I come in for a teeth cleaning?",
                    "How can I get a whiter smile?",
                    "Can my gap be closed with Invisalign?",
                  ].map((question) => (
                    <button
                      type="button"
                      key={question}
                      onClick={() => {
                        setTopic("All");
                        setQuery(question);
                        closeMobilePanel();
                      }}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {mobilePanel === "filter" && (
        <div
          className="mobile-services-sheet-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeMobilePanel();
          }}
        >
          <section
            className="mobile-services-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="faq-mobile-filter-title"
            ref={mobilePanelRef}
          >
            <header className="mobile-services-sheet-header">
              <h2 id="faq-mobile-filter-title">Filter questions</h2>
              <button
                type="button"
                aria-label="Close"
                onClick={closeMobilePanel}
              >
                <X size={21} aria-hidden="true" />
              </button>
            </header>
            <div className="mobile-services-sheet-options">
              {topics.map((questionTopic) => (
                <button
                  type="button"
                  key={questionTopic}
                  aria-pressed={topic === questionTopic}
                  onClick={() => {
                    setTopic(questionTopic);
                    closeMobilePanel();
                  }}
                >
                  <span>{shortLabel[questionTopic] || questionTopic}</span>
                  <span className="mobile-services-radio" aria-hidden="true" />
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
