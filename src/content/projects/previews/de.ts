import thumbnailSmartStudy from "../../../assets/thumbnails/smartstudy.webp";
import thumbnailCdp from "../../../assets/thumbnails/cdp.webp";
import thumbnailAquaGuard from "../../../assets/thumbnails/aquaguard.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Smart Study Assistant",
    slug: "smartstudy",
    thumbnail: thumbnailSmartStudy,
    description: "KI-gestützter Lernassistent",
  },
  {
    title: "CDP",
    slug: "cdp",
    thumbnail: thumbnailCdp,
    description: "Moderne Web-Plattform",
  },
  {
    title: "AquaGuard",
    slug: "aquaguard",
    thumbnail: thumbnailAquaGuard,
    description: "Interaktive Aufklärungsplattform für aquatische Ökosysteme",
  },
] as const satisfies ProjectPreview[];
