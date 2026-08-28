import thumbnailSmartStudy from "../../../assets/thumbnails/smartstudy.webp";
import thumbnailCdp from "../../../assets/thumbnails/cdp.webp";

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
] as const satisfies ProjectPreview[];
