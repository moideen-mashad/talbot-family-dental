"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { createContext, useContext, useEffect, useState } from "react";
import { BottomTabs, PageLinks, MobileMenu } from "./Navigation";
import {
  CalendarDays,
  Phone,
  MapPin,
  MessageCircle,
  ExternalLink,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { footerHours } from "./schedule";

const Booking = dynamic(() => import("./Booking"), { ssr: false });

const phone = "tel:+15196730279";
const map =
  "https://www.google.com/maps/search/?api=1&query=Talbot+Family+Dental+798+Talbot+Street+London+Ontario";
const facebookUrl = "https://www.facebook.com/TalbotFamilyDentalLondon/";
const instagramUrl = "https://www.instagram.com/dr.kliman_talbotfamilydental/";

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Talbot Family Dental home">
      <Image
        src="/images/talbot-logo.png"
        alt="Talbot Family Dental"
        width={520}
        height={119}
        className="clinic-logo"
      />
    </Link>
  );
}

function ThemeToggle() {
  useEffect(() => {
    function syncTheme(event) {
      if (event.key === "talbot-theme" || event.key === null) {
        document.documentElement.dataset.theme = event.newValue === "dark" ? "dark" : "light";
      }
    }
    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("talbot-theme", theme);
    } catch {
      // The selected theme still applies when browser storage is unavailable.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle}>
      <span className="to-dark" title="Switch to dark mode">
        <Moon size={19} aria-hidden="true" /><span>Switch to dark mode</span>
      </span>
      <span className="to-light" title="Switch to light mode">
        <Sun size={19} aria-hidden="true" /><span>Switch to light mode</span>
      </span>
    </button>
  );
}

export function BookButton({ open, children = "Book Now" }) {
  return (
    <button className="primary" onClick={() => open("New patient exam")}>
      <CalendarDays size={17} />
      {children}
    </button>
  );
}

const VisitContext = createContext(null);
export function useBookVisit() {
  return useContext(VisitContext);
}

export default function SiteShell({ children }) {
  const [loadMap, setLoadMap] = useState(false);
  const [booking, setBooking] = useState("");

  return (
    <VisitContext.Provider value={setBooking}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div id="top" className="top-strip">
        <div className="wrap">
          <span>
            <MapPin size={13} />
            798 Talbot St., London, ON · Free On-site Parking
          </span>
          <span>
            <i className="status-dot" />
            By Appointment Only · Welcoming New Patients
          </span>
        </div>
      </div>
      <header>
        <div className="wrap nav">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            <PageLinks />
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
            <a className="phone" href={phone} aria-label="Call 519-673-0279">
              <Phone size={16} />
              519-673-0279
            </a>
            <BookButton open={setBooking} />
            <MobileMenu themeToggle={<ThemeToggle />} />
          </div>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div className="footer-brand-col">
            <Brand />
            <p>
              Serving the London community with healthy smiles for the whole
              family.
            </p>
          </div>

          <div className="footer-col">
            <h3>Contact</h3>
            <div className="footer-list">
              <a href={phone}>
                <Phone size={16} aria-hidden="true" />
                <span>519-673-0279</span>
              </a>
              <a href="sms:+12262708044">
                <MessageCircle size={16} aria-hidden="true" />
                <span>Text 226-270-8044</span>
              </a>
              <a href="mailto:admin@798talbotdental.ca">
                <Mail size={16} aria-hidden="true" />
                <span>admin@798talbotdental.ca</span>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Address</h3>
            <div className="footer-list">
              <a href={map} target="_blank" rel="noreferrer">
                <MapPin size={16} aria-hidden="true" />
                <span>
                  798 Talbot St., London, ON N6A 2V6{" "}
                  <ExternalLink size={12} aria-hidden="true" />
                </span>
              </a>
            </div>
            <p className="footer-note">
              Free on-site parking off Talbot St.
              <br />
              Wheelchair accessible office.
            </p>
            {loadMap ? (
              <div className="footer-map-embed">
                <iframe
                  title="Map of Talbot Family Dental"
                  src="https://maps.google.com/maps?q=798%20Talbot%20Street%20London%20Ontario&t=&z=15&ie=UTF8&iwloc=&output=embed"
                />
              </div>
            ) : (
              <button
                type="button"
                className="footer-map-btn"
                onClick={() => setLoadMap(true)}
              >
                <MapPin size={15} aria-hidden="true" />
                Preview map here
              </button>
            )}
          </div>

          <div className="footer-col">
            <h3>Hours</h3>
            <div className="footer-hours-list">
              {footerHours.map(([d, h]) => (
                <div className="hours" key={d}>
                  <span>{d}</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <small className="footer-appt-note">By Appointment Only</small>
          </div>
        </div>

        <div className="wrap foot-end">
          <span>© {new Date().getFullYear()} Talbot Family Dental</span>
          <div className="foot-end-right">
            <div className="social-links" aria-label="Social media">
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Talbot Family Dental on Facebook"
              >
                <Image
                  src="/images/clinic/facebook-white.webp"
                  alt=""
                  width={20}
                  height={20}
                />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Talbot Family Dental on Instagram"
              >
                <Image
                  src="/images/clinic/instagram-white.webp"
                  alt=""
                  width={20}
                  height={20}
                />
              </a>
            </div>
            <a className="back-top-link" href="#top">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
      <div className="mobilebar">
        <BookButton open={setBooking}>Request a visit</BookButton>
        <BottomTabs />
      </div>
      {booking && (
        <Booking initialVisit={booking} onClose={() => setBooking("")} />
      )}
    </VisitContext.Provider>
  );
}
