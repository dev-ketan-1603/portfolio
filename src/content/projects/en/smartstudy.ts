import type { ProjectContent } from "../../types";

export default {
  title: "Smart Study Assistant",
  theme: "dark",
  tags: ["python", "ai", "javascript", "html", "css"],
  videoBorder: false,
  // live: undefined, // Not deployed yet
  // source: undefined, // Not on GitHub yet — add when published
  description:
    "Smart Study Assistant is an AI-powered application that helps students learn more effectively by leveraging modern language models and intelligent automation.<br/><br/>Built to solve a real problem: making self-study more productive and interactive using AI. The system integrates language model capabilities to assist with summarization, Q&A, and study planning.",
  components: [],
} as const satisfies ProjectContent;
