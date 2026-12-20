const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "short",
  day: "2-digit",
});

const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "short",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const postDateFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  day: "2-digit",
});

export function formatDateTime(date: Date, showTime = false) {
  return (showTime ? dateTimeFormatter : dateFormatter).format(date);
}

export function formatPostDate(date: Date) {
  return postDateFormatter.format(date);
}
