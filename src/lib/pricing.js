import { DEFAULT_SERVICE_KEY, SERVICES } from "../data/services.js";
import { formatCurrency } from "./format.js";

export const getService = (key) => SERVICES[key] ?? SERVICES[DEFAULT_SERVICE_KEY];

export const calculateTotal = (service, weight) => {
  if (!service || !Number.isFinite(weight)) return 0;
  return Math.round(
    service.packageWeight
      ? (weight * service.rate) / service.packageWeight
      : weight * service.rate,
  );
};

export const getRateLabel = (service) =>
  service.packageWeight
    ? `${service.packageWeight} kg / ${formatCurrency(service.rate)}`
    : `${formatCurrency(service.rate)} / kg`;

export const getPriceNote = (service) =>
  service.packageWeight
    ? `Tarif paket ${service.packageWeight} kg; kelebihan dihitung prorata.`
    : "Harga dihitung berdasarkan berat pakaian.";

export const getWeightLabel = (service, weight) => {
  const value = weight || 0;
  return service.packageWeight
    ? `${value} kg × ${formatCurrency(service.rate)} / ${service.packageWeight} kg`
    : `${value} kg × ${formatCurrency(service.rate)} / kg`;
};
