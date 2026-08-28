export const social = [
  { url: "mailto:ketan160307@gmail.com", name: "mail" },
  { url: "https://github.com/dev-ketan-1603", name: "github" },
  { url: "https://www.linkedin.com/in/ketan-yadav-752693379/", name: "linkedin" },
  // { url: "https://leetcode.com/u/dev-ketan-1603/", name: "leetcode" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];

