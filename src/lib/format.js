const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const fullDateFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "full" });
const mediumDateFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" });
const dateTimeFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
});
const timeFormatter = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
});

export const formatCurrency = (amount) =>
  currencyFormatter.format(Number.isFinite(amount) ? amount : 0);

export const formatFullDate = (value = new Date()) => fullDateFormatter.format(new Date(value));

export const formatMediumDate = (value = new Date()) => mediumDateFormatter.format(new Date(value));

export const formatDateTime = (value) => dateTimeFormatter.format(new Date(value));

export const formatTime = (value) => timeFormatter.format(new Date(value));

export const isToday = (value) =>
  new Date(value).toDateString() === new Date().toDateString();
