"use client";
import { CalendarDays } from "lucide-react";
import { useBookVisit } from "./SiteShell";
export default function RequestVisit({
  visit = "New patient exam",
  children = "Request an appointment",
  compact = false,
}) {
  const open = useBookVisit();
  return (
    <button
      className={compact ? "visit-link" : "primary"}
      onClick={() => open(visit)}
      aria-label={compact ? "Ask about " + visit : undefined}
    >
      <CalendarDays size={16} aria-hidden="true" />
      {children}
    </button>
  );
}
