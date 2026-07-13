export const CATEGORIES = [
  { id: "Food",      emoji: "🍜", color: "#f9a03f", bg: "rgba(249,160,63,0.15)" },
  { id: "Travel",    emoji: "✈️",  color: "#3fc8f9", bg: "rgba(63,200,249,0.15)" },
  { id: "Marketing", emoji: "📣", color: "#c87af9", bg: "rgba(200,122,249,0.15)" },
  { id: "Utilities", emoji: "⚡",  color: "#f9e33f", bg: "rgba(249,227,63,0.15)" },
  { id: "Other",     emoji: "📦", color: "#7b9cf9", bg: "rgba(123,156,249,0.15)" },
];

export const CURRENCIES = [
  "EUR", "GBP", "USD",   "CNY", "AUD", "CAD", "CHF", "SGD",
];

export const CAT_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export const fmt = (amount, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);