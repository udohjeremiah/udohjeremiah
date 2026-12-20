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

const longDateFormatter = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function formatDateTime(date: Date, showTime = false) {
  return (showTime ? dateTimeFormatter : dateFormatter).format(date);
}

export function formatPostDate(date: Date) {
  return postDateFormatter.format(date);
}

export function formatLongDate(date: Date) {
  return longDateFormatter.format(date);
}

export function getReadingTime(content = "", wordsPerMinute = 200) {
  const text = content
    .replace(/^---[\s\S]*?---/, "")
    .replace(/(?:```|~~~)[\s\S]*?(?:```|~~~)/g, " ")
    .replace(/`[^`\n]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/(?:^|\s)(?:import|export)\s[^\n]*/g, " ")
    .replace(/[#>*_~|-]/g, " ");

  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}
