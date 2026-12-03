"use client";

import { ExternalLink } from "lucide-react";
import ExpandableText from "./ExpandableText";

const leaveReviewUrl = "https://g.page/r/Cb5eQGu2KAbJEBM/review";
const dentistReviewsUrl =
  "https://www.ratemds.com/doctor-ratings/dr-adam-kliman-london-on-ca/";
const officeReviewsUrl =
  "https://www.google.com/search?q=talbot+family+dental#lrd=0x882ef1fde1b17a31:0xc90628b66b405ebe,1,,,,";

const taraReview =
  "After experiencing other dentists in the area, I am very impressed with Talbot Family Dental. With their quick and helpful responses through e-mail, very thorough questions to help understand my situation, and great knowledge of their up-to-date equipment. Miranda, the dental assistant is very kind, knowledgeable of the field, and also helped distract me from my dental anxiety with her humour. Dr. Erin Gorman is compassionate, very knowledgeable and helped correct a previous dentist's efforts to fill a stubborn cavity and I am so happy with the result of the tooth. I am very grateful to have visited!";

export default function Stories({ onBook }) {
  return (
    <section className="stories" id="stories">
      <div className="wrap">
        <div className="label">
          <span />
          Patient Reviews
        </div>
        <h2>
          What Our Clients <em>Say.</em>
        </h2>
        <div className="story-layout">
          <div className="story-panel">
            <div className="story-quote-wrap">
              <ExpandableText
                text={`“${taraReview}”`}
                lines={4}
                threshold={210}
                className="full-review-quote"
              />
            </div>
            <p className="story-meta">Tara · Patient Review</p>
            <div className="story-controls">
              <a
                className="story-link"
                href={leaveReviewUrl}
                target="_blank"
                rel="noreferrer"
              >
                Click here to leave us a review!
                <ExternalLink size={13} />
              </a>
              <a
                className="story-link"
                href={dentistReviewsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Dentist Reviews
                <ExternalLink size={13} />
              </a>
              <a
                className="story-link"
                href={officeReviewsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Office Reviews
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
          <aside className="story-book">
            <h3>We Welcome New Patients</h3>
            <p>
              New to Talbot Family Dental? Welcome, it’s a pleasure to meet you!
              Contact us today to book your first appointment or get a free
              quote.
            </p>
            <button className="primary" type="button" onClick={onBook}>
              Book Now
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
