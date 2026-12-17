export const SERVICES = {
  "damp-wash": { label: "Cuci lembab", rate: 10000, packageWeight: 7 },
  "dry-wash": { label: "Cuci kering", rate: 20000, packageWeight: 7 },
  "dry-fold": { label: "Cuci kering + lipat", rate: 24000, packageWeight: 7 },
  ironing: { label: "Setrika", rate: 4500 },
  complete: { label: "Komplit", rate: 5500 },
};

export const DEFAULT_SERVICE_KEY = "damp-wash";

export const SERVICE_OPTIONS = [
  { value: "damp-wash", label: "Cuci lembab — 7 kg / Rp 10.000" },
  { value: "dry-wash", label: "Cuci kering — 7 kg / Rp 20.000" },
  { value: "dry-fold", label: "Cuci kering + lipat — 7 kg / Rp 24.000" },
  { value: "ironing", label: "Setrika — Rp 4.500 / kg" },
  { value: "complete", label: "Komplit — Rp 5.500 / kg" },
];
