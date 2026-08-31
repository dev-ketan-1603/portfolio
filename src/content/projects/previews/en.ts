import thumbnailSmartStudy from "../../../assets/thumbnails/smartstudy.webp";
import thumbnailCdp from "../../../assets/thumbnails/cdp.webp";
import thumbnailAquaGuard from "../../../assets/thumbnails/aquaguard.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Smart Study Assistant",
    slug: "smartstudy",
    thumbnail: thumbnailSmartStudy,
    description: "AI-powered study assistant",
  },
  {
    title: "CDP",
    slug: "cdp",
    thumbnail: thumbnailCdp,
    description: "Modern web platform",
  },
  {
    title: "AquaGuard",
    slug: "aquaguard",
    thumbnail: thumbnailAquaGuard,
    description: "Interactive educational ecosystem awareness platform",
  },
] as const satisfies ProjectPreview[];
