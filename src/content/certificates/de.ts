import type { CertificatePreview } from "../types";

// Echte Zertifikate — title/issuer/date/url/image bei neuen Zertifikaten aktualisieren.
// "url" auf einen öffentlichen Link setzen, damit die Karte in einem neuen Tab öffnet.
export default [
  {
    title: "Einführung in Künstliche Intelligenz",
    issuer: "Infosys Springboard",
    date: "27. März 2026",
    url: "/certificates/infosys-ai.png",
    image: "/certificates/infosys-ai.png",
  },
  {
    title: "Effektives Zeitmanagement",
    issuer: "Tech Veda",
    date: "29. Oktober 2025",
    url: "/certificates/techveda-time.png",
    image: "/certificates/techveda-time.png",
  },
  {
    title: "Cyber Smart",
    issuer: "WNS Cares Foundation",
    date: "25. Juni 2026",
    url: "/certificates/wns-cyber-smart.png",
    image: "/certificates/wns-cyber-smart.png",
  },
  {
    title: "CS105: Einführung in Python",
    issuer: "Saylor Academy",
    date: "6. Februar 2026",
    url: "/certificates/saylor-python.png",
    image: "/certificates/saylor-python.png",
  },
] as const satisfies CertificatePreview[];
