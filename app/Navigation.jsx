"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  House,
  Stethoscope,
  CalendarDays,
  UsersRound,
  CircleHelp,
  Menu,
  X,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
} from "lucide-react";

const pages = [
  ["Home", "/", House],
  ["Services", "/services", Stethoscope],
  ["Booking", "/booking", CalendarDays],
  ["Meet The Team", "/meet-the-team", UsersRound],
  ["FAQ", "/faq", CircleHelp],
];

export function PageLinks({ mobile = false, onNavigate }) {
  const pathname = usePathname();
  return pages.map(([label, href, Icon]) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      onNavigate={onNavigate}
      onClick={(event) => {
        if (
          pathname === href &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.shiftKey &&
          !event.altKey
        )
          onNavigate?.();
      }}
    >
      {mobile && <Icon size={20} aria-hidden="true" />}
      {label}
    </Link>
  ));
}

export function BottomTabs() {
  const pathname = usePathname();
  return (
    <nav className="app-tabs" aria-label="Main tabs">
      {pages.map(([label, href, Icon]) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
          <Icon size={20} aria-hidden="true" />
          {href === "/meet-the-team" ? "Team" : label}
        </Link>
      ))}
    </nav>
  );
}

export function MobileMenu() {
  const panel = useRef(null);
  const [open, setOpen] = useState(false);
  const close = () => panel.current?.close();

  useEffect(() => {
    if (!open) return;
    const breakpoint = window.matchMedia("(min-width: 1024px)");
    const resize = () => {
      if (breakpoint.matches) close();
    };
    window.addEventListener("popstate", close);
    breakpoint.addEventListener("change", resize);
    return () => {
      window.removeEventListener("popstate", close);
      breakpoint.removeEventListener("change", resize);
    };
  }, [open]);

  return (
    <>
      <button
        className="menu"
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        aria-expanded={open}
        onClick={() => {
          panel.current.showModal();
          setOpen(true);
        }}
      >
        <Menu size={20} aria-hidden="true" />
        Menu
      </button>
      <dialog
        id="mobile-menu"
        ref={panel}
        className="mobile-menu-panel"
        aria-labelledby="mobile-menu-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target !== panel.current) return;
          const { top, left, right, bottom } =
            panel.current.getBoundingClientRect();
          if (
            event.clientX < left ||
            event.clientX > right ||
            event.clientY < top ||
            event.clientY > bottom
          )
            close();
        }}
      >
        <div className="menu-heading">
          <h2 id="mobile-menu-title">Talbot Family Dental</h2>
          <button
            type="button"
            aria-label="Close menu"
            autoFocus
            onClick={close}
          >
            <X size={20} />
          </button>
        </div>
        <nav aria-label="Patient information">
          <Link href="/booking#first" onClick={close}>New patient information</Link>
          <Link href="/booking#payment" onClick={close}>Payment information</Link>
          <Link href="/booking#hours" onClick={close}>Office hours</Link>
        </nav>
        <div className="drawer-foot">
          <a href="tel:+15196730279">
            <Phone size={17} aria-hidden="true" />
            Call 519-673-0279
          </a>
          <a href="sms:+12262708044">
            <MessageCircle size={17} aria-hidden="true" />
            Text 226-270-8044
          </a>
          <a href="mailto:admin@798talbotdental.ca">
            <Mail size={17} aria-hidden="true" />
            admin@798talbotdental.ca
          </a>
          <div className="drawer-social-row">
            <p>
              <MapPin size={15} aria-hidden="true" />
              798 Talbot St., London, ON
            </p>
            <div className="drawer-socials">
              <a
                href="https://www.facebook.com/TalbotFamilyDentalLondon/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <Image
                  src="/images/clinic/facebook-black.webp"
                  alt=""
                  width={22}
                  height={22}
                />
              </a>
              <a
                href="https://www.instagram.com/dr.kliman_talbotfamilydental/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Image
                  src="/images/clinic/instagram-black.webp"
                  alt=""
                  width={22}
                  height={22}
                />
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
