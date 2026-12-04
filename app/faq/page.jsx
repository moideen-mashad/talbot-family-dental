import Questions from "./Questions";

export const metadata = {
  title: "FAQ | Talbot Family Dental",
  description:
    "Frequently Asked Questions about Dental Hygiene, New Patients, Cosmetic Dentistry, Whitening, Invisalign and Dental Implants at Talbot Family Dental.",
};

export default function FaqPage() {
  return (
    <main id="main" className="faq-page">
      <Questions />
    </main>
  );
}
