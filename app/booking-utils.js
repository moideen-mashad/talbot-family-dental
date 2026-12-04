import { schedule } from "./schedule";

const localClock = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function clinicNow() {
  const parts = Object.fromEntries(
    localClock.formatToParts(new Date()).map((part) => [part.type, part.value]),
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

export function visitTimes(date) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return [];

  const parsedDate = new Date(`${date}T12:00:00Z`);
  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== date
  ) {
    return [];
  }

  const now = clinicNow();
  if (date < now.date) return [];

  const day = schedule[parsedDate.getUTCDay()];
  if (day?.start == null) return [];

  const times = [];
  for (let minute = day.start; minute < day.end; minute += 30) {
    if (date === now.date && minute <= now.minutes) continue;
    const hour = Math.floor(minute / 60);
    times.push(
      `${hour % 12 || 12}:${minute % 60 ? "30" : "00"} ${hour >= 12 ? "PM" : "AM"}`,
    );
  }
  return times;
}
