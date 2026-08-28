import thumbnailSmartStudy from "../../../assets/thumbnails/smartstudy.webp";
import thumbnailCdp from "../../../assets/thumbnails/cdp.webp";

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
] as const satisfies ProjectPreview[];
