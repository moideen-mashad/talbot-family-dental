"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Moon,
  Phone,
  Sun,
  Sunset,
  X,
} from "lucide-react";
import "./booking.css";
import { schedule, footerHours } from "./schedule";
import { SERVICE_OPTIONS } from "./booking-options";
import { clinicNow, visitTimes } from "./booking-utils";

function matchServiceName(raw) {
  if (!raw) return SERVICE_OPTIONS[0];
  const exact = SERVICE_OPTIONS.find(
    (s) => s.toLowerCase() === raw.trim().toLowerCase(),
  );
  if (exact) return exact;

  const text = raw.toLowerCase();
  if (/new patient/.test(text)) return "New Patient Exam";
  if (/clean|hygiene/.test(text)) return "Dental Hygiene (Cleanings)";
  if (/child/.test(text)) return "Children's Dentistry";
  if (/emergency|toothache/.test(text)) return "Emergency Dentistry";
  if (/sedation/.test(text)) return "Sedation Dentistry";
  if (/crown/.test(text)) return "Crowns";
  if (/bridge/.test(text)) return "Bridges";
  if (/veneer/.test(text)) return "Veneers";
  if (/denture/.test(text)) return "Dentures";
  if (/whiten/.test(text)) return "Teeth Whitening";
  if (/invisalign/.test(text)) return "Invisalign®";
  if (/root canal/.test(text)) return "Root Canals";
  if (/implant/.test(text)) return "Dental Implants";
  if (/resin|dmg/.test(text)) return "DMG Resin Infiltration";
  if (/extraction/.test(text)) return "Extractions";
  if (/sport/.test(text)) return "Sport Guards";
  if (/night|day.*guard|guard/.test(text)) return "Night Guards";
  if (/inlay|onlay/.test(text)) return "Dental Inlays";
  if (/general|restorative/.test(text)) return "General Dentistry";
  return SERVICE_OPTIONS[0];
}

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const ALL_PERIODS = ["Morning", "Afternoon", "Evening"];

const periodMeta = {
  Morning: { label: "Morning", Icon: Sun },
  Afternoon: { label: "Afternoon", Icon: Sunset },
  Evening: { label: "Evening", Icon: Moon },
};

function slotPeriod(slot) {
  const [hm, mer] = slot.split(" ");
  const hour = Number(hm.split(":")[0]);
  if (mer === "AM") return "Morning";
  if (hour === 12 || hour < 5) return "Afternoon";
  return "Evening";
}

function nextAvailableDate() {
  const start = new Date(clinicNow().date + "T12:00:00Z");
  for (let i = 0; i < 21; i++) {
    const candidate = new Date(start.getTime() + i * 86400000)
      .toISOString()
      .slice(0, 10);
    if (visitTimes(candidate).length > 0) return candidate;
  }
  return clinicNow().date;
}

function shiftMonth(ym, delta) {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

function buildCalendarDays(ym) {
  const [y, m] = ym.split("-").map(Number);
  const firstDow = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const totalDays = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells = Array(firstDow).fill(null);
  for (let d = 1; d <= totalDays; d++) {
    cells.push(
      `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
    );
  }
  return cells;
}

export default function Booking({ initialVisit, onClose }) {
  const dialog = useRef(null);
  const heading = useRef(null);
  const honeypot = useRef(null);
  const submissionRef = useRef({ signature: "", id: "" });
  const titleId = useId();

  const initialDate = nextAvailableDate();
  const initialSlots = visitTimes(initialDate);
  const initialPeriod = initialSlots.length
    ? slotPeriod(initialSlots[0])
    : "Morning";

  const [step, setStep] = useState(1);
  const [visit, setVisit] = useState(() => matchServiceName(initialVisit));
  const [date, setDate] = useState(initialDate);
  const [viewMonth, setViewMonth] = useState(initialDate.slice(0, 7));
  const [period, setPeriod] = useState(initialPeriod);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [dateError, setDateError] = useState("");

  const today = clinicNow().date;
  const minMonth = today.slice(0, 7);
  const maxMonth = shiftMonth(minMonth, 6);

  const times = visitTimes(date);
  const grouped = { Morning: [], Afternoon: [], Evening: [] };
  times.forEach((t) => grouped[slotPeriod(t)].push(t));

  const firstOpenPeriod =
    ALL_PERIODS.find((p) => grouped[p].length > 0) || "Morning";
  const activePeriod =
    grouped[period]?.length > 0 ? period : firstOpenPeriod;
  const visibleTimes = grouped[activePeriod] || [];

  const selectedDayInfo = date
    ? schedule[new Date(date + "T12:00:00Z").getUTCDay()]
    : null;

  const readableDate = date
    ? new Intl.DateTimeFormat("en-CA", {
        weekday: "short",
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(date + "T12:00:00Z"))
    : "";

  const monthLabel = new Intl.DateTimeFormat("en-CA", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(viewMonth + "-15T12:00:00Z"));

  const calendarCells = buildCalendarDays(viewMonth);

  useEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus();
    };
  }, []);

  useEffect(() => {
    heading.current?.focus();
  }, [step, submitted]);

  function selectDay(dayStr) {
    setDate(dayStr);
    const daySlots = visitTimes(dayStr);
    if (!daySlots.includes(time)) {
      setTime("");
    }
    if (daySlots.length) {
      const hasCurrentPeriod = daySlots.some((s) => slotPeriod(s) === period);
      if (!hasCurrentPeriod) {
        setPeriod(slotPeriod(daySlots[0]));
      }
    }
    setDateError("");
  }

  async function advance(event) {
    event.preventDefault();
    if (submitting || submitted) return;
    if (step > 1 && !visitTimes(date).includes(time)) {
      setStep(2);
      setDateError("Choose an available weekday and time slot.");
      return;
    }
    if (step < 3) setStep(step + 1);
    else {
      setSubmitError("");
      setSubmitting(true);
      try {
        const booking = {
          visit,
          date,
          time,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          notes: notes.trim(),
        };
        const signature = JSON.stringify(booking);
        if (submissionRef.current.signature !== signature) {
          if (!globalThis.crypto?.randomUUID) {
            throw new Error(
              "Your browser can't securely submit this form. Please call 519-673-0279.",
            );
          }
          submissionRef.current = {
            signature,
            id: globalThis.crypto.randomUUID(),
          };
        }

        const response = await fetch("/api/booking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...booking,
            submissionId: submissionRef.current.id,
            website: honeypot.current?.value || "",
          }),
        });
        let result;
        try {
          result = await response.json();
        } catch {
          throw new Error(
            "The server returned an unexpected response. Please try again or call 519-673-0279.",
          );
        }
        if (!response.ok) {
          throw new Error(
            result.error ||
              "We couldn't send your request right now. Please try again or call 519-673-0279.",
          );
        }
        if (result?.ok !== true) {
          throw new Error(
            "We couldn't confirm your request. Please try again or call 519-673-0279.",
          );
        }
        setSubmitted(true);
      } catch (error) {
        setSubmitError(
          error instanceof Error
            ? error.message
            : "We couldn't send your request right now. Please try again or call 519-673-0279.",
        );
      } finally {
        setSubmitting(false);
      }
    }
  }

  return (
    <dialog
      ref={dialog}
      className="booking-drawer"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (!submitting) onClose();
      }}
      onClick={(event) => {
        if (event.target !== dialog.current) return;
        if (submitting) return;
        const { left, right, top, bottom } = dialog.current.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom)
          onClose();
      }}
    >
      <div className="booking-inner">
        <div className="booking-top">
          <span>
            <CalendarDays size={18} aria-hidden="true" /> Appointment request
          </span>
          <button
            className="booking-close"
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close appointment request"
          >
            <X size={21} />
          </button>
        </div>

        <h2 id={titleId} tabIndex={-1} ref={heading}>
          {submitted
            ? "Thank you for your request."
            : [
                "Select a service",
                "Choose a day & time",
                "Your contact details",
              ][step - 1]}
        </h2>

        {submitted ? (
          <div className="booking-success" role="status">
            <span className="booking-success-icon" aria-hidden="true">
              <Check size={24} />
            </span>
            <p>
              We received your request and sent a copy to{" "}
              <strong>{email}</strong>. Our reception team will contact you to
              confirm availability.
            </p>
            <div className="booking-summary">
              <strong>{visit}</strong>
              <span>
                {readableDate} · {time}
              </span>
            </div>
            <button
              type="button"
              className="booking-primary"
              onClick={onClose}
            >
              Done
            </button>
            <a className="booking-phone" href="tel:+15196730279">
              <Phone size={16} /> Need help? Call 519-673-0279
            </a>
          </div>
        ) : (
          <>
            <div className="booking-progress" aria-label={`Step ${step} of 3`}>
              {["1. Service", "2. Day & time", "3. Contact"].map((item, i) => (
                <button
                  key={item}
                  type="button"
                  className="booking-step-tab"
                  disabled={
                    submitting ||
                    (i + 1 > step && (i + 1 === 3 ? !time : false))
                  }
                  data-active={i + 1 <= step}
                  data-current={step === i + 1}
                  aria-current={step === i + 1 ? "step" : undefined}
                  onClick={() => {
                    if (i + 1 === 1) setStep(1);
                    else if (i + 1 === 2) setStep(2);
                    else if (time) setStep(3);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>

            <form onSubmit={advance} aria-busy={submitting}>
              <div className="booking-honeypot" aria-hidden="true">
                <label htmlFor="booking-website">Leave this field empty</label>
                <input
                  id="booking-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  ref={honeypot}
                />
              </div>
              {step === 1 && (
                <div className="booking-step-body">
                  <fieldset className="booking-choices service-grid-choices">
                    <legend>Choose a service</legend>
                    <div className="service-chip-grid">
                      {SERVICE_OPTIONS.map((service) => {
                        const selected = visit === service;
                        return (
                          <label key={service} className="service-chip-option">
                            <input
                              type="radio"
                              name="visit"
                              value={service}
                              checked={selected}
                              onChange={() => setVisit(service)}
                            />
                            <span>{service}</span>
                            <i aria-hidden="true">
                              {selected && <Check size={13} />}
                            </i>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {visit === "Emergency Dentistry" && (
                    <a className="booking-urgent-banner" href="tel:+15196730279">
                      <Phone size={16} aria-hidden="true" />
                      <span>
                        Need urgent same-day care? Call{" "}
                        <strong>519-673-0279</strong> directly.
                      </span>
                    </a>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="booking-datetime">
                  <div className="calendar-card">
                    <div className="calendar-header">
                      <strong>{monthLabel}</strong>
                      <div className="calendar-nav">
                        <button
                          type="button"
                          aria-label="Previous month"
                          disabled={viewMonth <= minMonth}
                          onClick={() => setViewMonth(shiftMonth(viewMonth, -1))}
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          type="button"
                          aria-label="Next month"
                          disabled={viewMonth >= maxMonth}
                          onClick={() => setViewMonth(shiftMonth(viewMonth, 1))}
                        >
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="calendar-weekdays" aria-hidden="true">
                      {weekdays.map((w) => (
                        <span key={w}>{w}</span>
                      ))}
                    </div>
                    <div
                      className="calendar-grid"
                      role="group"
                      aria-label={monthLabel}
                    >
                      {calendarCells.map((dayStr, idx) => {
                        if (!dayStr)
                          return (
                            <span key={`empty-${idx}`} className="day-empty" />
                          );
                        const dayNum = Number(dayStr.slice(-2));
                        const available = visitTimes(dayStr).length > 0;
                        const isSelected = dayStr === date;
                        const isToday = dayStr === today;
                        return (
                          <button
                            key={dayStr}
                            type="button"
                            disabled={!available}
                            data-selected={isSelected}
                            data-today={isToday}
                            aria-pressed={isSelected}
                            aria-label={`${dayStr}${!available ? " (closed)" : ""}`}
                            className="calendar-day"
                            onClick={() => selectDay(dayStr)}
                          >
                            {dayNum}
                          </button>
                        );
                      })}
                    </div>
                    <div className="booking-hours-box" aria-label="Booking hours">
                      <div className="booking-hours-head">
                        <Clock3 size={14} aria-hidden="true" />
                        <strong>Booking Hours (By Appointment Only)</strong>
                      </div>
                      <div className="booking-hours-rows">
                        {footerHours.map(([daysLabel, hrsLabel]) => {
                          const dow = date
                            ? new Date(date + "T12:00:00Z").getUTCDay()
                            : -1;
                          const isActive =
                            (daysLabel === "Mon." && dow === 1) ||
                            (daysLabel === "Tues." && dow === 2) ||
                            (daysLabel === "Wed. - Thurs." &&
                              (dow === 3 || dow === 4)) ||
                            (daysLabel === "Fri." && dow === 5) ||
                            (daysLabel === "Sat. - Sun." &&
                              (dow === 0 || dow === 6));
                          return (
                            <div
                              className="booking-hour-item"
                              key={daysLabel}
                              data-active={isActive}
                            >
                              <span>{daysLabel}</span>
                              <span>{hrsLabel}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="timeslot-section">
                    <div className="timeslot-head">
                      <span className="timeslot-title">
                        Select a preferred time
                      </span>
                      <span className="timezone-hint">London, ON</span>
                    </div>

                    <div
                      className="period-tabs"
                      role="tablist"
                      aria-label="Time of day"
                    >
                      {ALL_PERIODS.map((p) => {
                        const { label, Icon } = periodMeta[p];
                        const count = grouped[p].length;
                        const active = activePeriod === p && count > 0;
                        return (
                          <button
                            key={p}
                            type="button"
                            role="tab"
                            disabled={count === 0}
                            aria-selected={active}
                            data-active={active}
                            onClick={() => setPeriod(p)}
                          >
                            <Icon size={14} aria-hidden="true" />
                            <span>{label}</span>
                            <small>{count > 0 ? count : "—"}</small>
                          </button>
                        );
                      })}
                    </div>

                    {visibleTimes.length > 0 ? (
                      <div
                        className="timeslot-grid"
                        role="group"
                        aria-label={`${activePeriod} times`}
                      >
                        {visibleTimes.map((slot) => {
                          const chosen = time === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              className="timeslot-btn"
                              data-selected={chosen}
                              aria-pressed={chosen}
                              onClick={() => {
                                setTime(slot);
                                setDateError("");
                              }}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="timeslot-empty" role="status">
                        No remaining times on this day. Please pick another
                        open weekday above.
                      </p>
                    )}

                    <div
                      className="selection-preview"
                      data-ready={Boolean(date && time)}
                      role="status"
                    >
                      <CalendarDays size={16} aria-hidden="true" />
                      {date && time ? (
                        <span>
                          <strong>{visit}</strong> ·{" "}
                          <strong>{readableDate}</strong> at{" "}
                          <strong>{time}</strong>
                        </span>
                      ) : (
                        <span>
                          <strong>{visit}</strong> ·{" "}
                          <strong>{readableDate}</strong> — select a time slot
                        </span>
                      )}
                    </div>

                    {dateError && (
                      <p className="booking-error" role="alert">
                        {dateError}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="booking-fields">
                  <div className="booking-summary">
                    <div className="summary-row">
                      <div>
                        <strong>{visit}</strong>
                        <span>
                          {readableDate} · {time}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="summary-edit"
                        disabled={submitting}
                        onClick={() => setStep(1)}
                      >
                        Change
                      </button>
                    </div>
                  </div>
                  <label>
                    Full name
                    <input
                      required
                      autoComplete="name"
                      placeholder="Jane Doe"
                      value={name}
                      maxLength={120}
                      pattern=".*\S.*"
                      onChange={(event) => setName(event.target.value)}
                    />
                  </label>
                  <label>
                    Phone number
                    <input
                      required
                      type="tel"
                      autoComplete="tel"
                      placeholder="519-555-0199"
                      minLength={7}
                      maxLength={30}
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      maxLength={254}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                    />
                  </label>
                  <label>
                    Note for reception (optional)
                    <input
                      type="text"
                      placeholder="A brief question for our team"
                      value={notes}
                      maxLength={160}
                      onChange={(event) => setNotes(event.target.value)}
                    />
                  </label>
                  <p className="booking-footnote">
                    Your contact details and request will be sent to reception
                    and saved in our booking log. Please do not include private
                    health information. This is not a confirmed appointment.
                  </p>
                </div>
              )}

              {submitError && (
                <p className="booking-submit-error" role="alert">
                  {submitError}
                </p>
              )}

              <div className="booking-actions">
                {step > 1 ? (
                  <button
                    className="booking-back"
                    type="button"
                    disabled={submitting}
                    onClick={() => setStep(step - 1)}
                  >
                    Back
                  </button>
                ) : (
                  <span />
                )}
                <button
                  className="booking-primary"
                  type="submit"
                  disabled={submitting || (step === 2 && !time)}
                >
                  {submitting
                    ? "Sending request..."
                    : step === 3
                      ? "Send appointment request"
                      : "Continue"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
