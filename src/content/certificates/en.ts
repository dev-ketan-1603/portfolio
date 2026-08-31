import type { CertificatePreview } from "../types";

// Placeholder entries — replace title/issuer/date/url with your real certificates.
// Set "url" to a certificate's public link (e.g. Credly, LinkedIn, Google Drive) to make its card open in a new tab.
export default [
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "Infosys Springboard",
    date: "March 27, 2026",
    url: "/certificates/infosys-ai.png",
    image: "/certificates/infosys-ai.png",
  },
  {
    title: "Effective Time Management",
    issuer: "Tech Veda",
    date: "October 29, 2025",
    url: "/certificates/techveda-time.png",
    image: "/certificates/techveda-time.png",
  },
  {
    title: "Cyber Smart",
    issuer: "WNS Cares Foundation",
    date: "June 25, 2026",
    url: "/certificates/wns-cyber-smart.png",
    image: "/certificates/wns-cyber-smart.png",
  },
  {
    title: "CS105: Introduction to Python",
    issuer: "Saylor Academy",
    date: "February 6, 2026",
    url: "/certificates/saylor-python.png",
    image: "/certificates/saylor-python.png",
  },
] as const satisfies CertificatePreview[];
