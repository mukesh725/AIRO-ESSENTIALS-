type CalendarEvent = {
  title: string;
  details: string;
  location: string;
  startDate: string;
  startTime: string;
};

export function buildGoogleCalendarUrl(event: CalendarEvent) {
  const start = toCalendarDate(event.startDate, event.startTime);
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const dates = `${formatDate(start)}/${formatDate(end)}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    details: event.details,
    location: event.location,
    dates
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function toCalendarDate(date: string, time: string) {
  const [hours, minutesPart] = time.split(":");
  const [minutes, meridiem] = minutesPart.split(" ");
  const hour = Number(hours) + (meridiem === "PM" && hours !== "12" ? 12 : 0);

  return new Date(`${date}T${String(hour).padStart(2, "0")}:${minutes}:00`);
}

function formatDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}
