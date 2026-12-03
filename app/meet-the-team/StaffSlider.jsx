"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ExpandableText from "../ExpandableText";

const GROUPS = ["All", "Dental Hygiene", "Dental Assisting", "Administration"];

export default function StaffSlider({ members }) {
  const [group, setGroup] = useState("All");
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);
  const swipeStartX = useRef(null);

  useEffect(() => {
    const updatePerView = () => {
      const w = window.innerWidth;
      setPerView(w <= 640 ? 1 : w <= 980 ? 2 : 3);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const filtered = members.filter(
    (m) => group === "All" || m.group === group,
  );
  const maxIndex = Math.max(0, filtered.length - perView);
  const current = Math.min(index, maxIndex);

  const prev = () => setIndex(current <= 0 ? maxIndex : current - 1);
  const next = () => setIndex(current >= maxIndex ? 0 : current + 1);

  return (
    <div className="staff-slider-wrap">
      <div className="staff-slider-top">
        <div className="chips staff-filter-chips" aria-label="Filter team by role">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => {
                setGroup(g);
                setIndex(0);
              }}
            >
              {g}
            </button>
          ))}
        </div>

        {maxIndex > 0 && (
          <div className="switcher staff-slider-controls">
            <button
              type="button"
              aria-label="Previous team member"
              onClick={prev}
            >
              <ChevronLeft />
            </button>
            <div
              className="slide-dots"
              role="tablist"
              aria-label="Team slide position"
            >
              {Array.from({ length: maxIndex + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  className="slide-dot"
                  aria-selected={i === current}
                  aria-label={`Slide ${i + 1} of ${maxIndex + 1}`}
                  data-active={i === current}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <span>
              {current + 1} / {maxIndex + 1}
            </span>
            <button
              type="button"
              aria-label="Next team member"
              onClick={next}
            >
              <ChevronRight />
            </button>
          </div>
        )}
      </div>

      <div
        className="staff-slider-viewport"
        style={{ "--slide": current, "--per-view": perView }}
        onPointerDown={(e) => {
          swipeStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipeStartX.current == null) return;
          const dx = e.clientX - swipeStartX.current;
          swipeStartX.current = null;
          if (Math.abs(dx) > 40 && maxIndex > 0) {
            dx < 0 ? next() : prev();
          }
        }}
      >
        <div className="staff-slider-track">
          {filtered.map(({ name, role, photo, bio }) => (
            <article className="staff-slide-card" key={`${name}-${photo}`}>
              <div className="staff-slide-inner">
                <div className="staff-slide-photo">
                  <Image
                    src={"/images/clinic/" + photo + ".webp"}
                    alt={`${name}, ${role}`}
                    fill
                    sizes="(max-width:640px) 92vw, (max-width:980px) 46vw, 31vw"
                  />
                </div>
                <div className="profile-copy">
                  <span>{role}</span>
                  <h3>{name}</h3>
                  <ExpandableText text={bio} lines={3} threshold={150} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
