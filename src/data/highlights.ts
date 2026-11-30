import type { Localized } from "./types";

/**
 * Links públicos das medalhas no Credly. Edite aqui.
 * Com o link vazio (""), o card aparece sem o selo "Verificado" e sem o link.
 */
const CREDLY = {
  networkTechnician: "https://www.credly.com/badges/c5a28fd8-b66b-48a9-92a1-d42d86f4cafd",
  javascriptEssentials1: "https://www.credly.com/badges/c02876f8-1f5d-4c6a-a7c7-d5b37d17bdae",
  javascriptEssentials2: "https://www.credly.com/badges/a3d6c89c-00e0-4af9-a808-e369635f2070",
  digitalSafety: "https://www.credly.com/badges/6e47f38e-d261-487f-ae71-834603782907",
};

export type HighlightBadge = {
  /** Nome oficial da medalha (texto alternativo e link). */
  name: string;
  /** Nome curto no link, quando o card tem mais de uma medalha. */
  label?: string;
  /** Imagem em public/. */
  image: string;
  url: string;
};

export type Highlight = {
  id: string;
  title: Localized;
  issuer: string;
  date: Localized;
  badges: HighlightBadge[];
};

/** Certificações em destaque, na ordem em que aparecem. */
export const highlights: Highlight[] = [
  {
    id: "network-technician",
    title: { pt: "Network Technician Career Path", en: "Network Technician Career Path" },
    issuer: "Cisco Networking Academy",
    date: { pt: "nov/2026", en: "Nov 2026" },
    badges: [
      {
        name: "Network Technician Career Path",
        image: "/badges/network-technician.png",
        url: CREDLY.networkTechnician,
      },
    ],
  },
  {
    id: "javascript-essentials",
    title: { pt: "JavaScript Essentials 1 e 2", en: "JavaScript Essentials 1 & 2" },
    issuer: "Cisco Networking Academy",
    date: { pt: "mai/2026", en: "May 2026" },
    badges: [
      {
        name: "JavaScript Essentials 1",
        label: "Essentials 1",
        image: "/badges/javascript-essentials-1.png",
        url: CREDLY.javascriptEssentials1,
      },
      {
        name: "JavaScript Essentials 2",
        label: "Essentials 2",
        image: "/badges/javascript-essentials-2.png",
        url: CREDLY.javascriptEssentials2,
      },
    ],
  },
  {
    id: "digital-safety",
    title: { pt: "Digital Safety and Security Awareness", en: "Digital Safety and Security Awareness" },
    issuer: "Cisco Networking Academy",
    date: { pt: "set/2026", en: "Sep 2026" },
    badges: [
      {
        name: "Digital Safety and Security Awareness",
        image: "/badges/digital-safety.png",
        url: CREDLY.digitalSafety,
      },
    ],
  },
];
