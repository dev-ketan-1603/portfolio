import type { EducationEntry } from "../types";

export default [
  {
    institution: "Lovely Professional University",
    location: "Punjab, Indien",
    qualification: "B.Tech – Informatik (KI & Machine Learning)",
    score: "CGPA: 8.0/10.0",
    duration: "2025–2029",
    coursework: ["DSA", "DBMS", "OOP", "Rechnernetze", "Betriebssysteme", "KI"],
  },
  {
    institution: "PM SHRI Kendriya Vidyalaya Vehicle Factory Jabalpur",
    location: "Jabalpur, Madhya Pradesh",
    qualification: "Klasse XII",
    score: "Note: 78%",
    duration: "2024–2025",
  },
  {
    institution: "PM SHRI Kendriya Vidyalaya Vehicle Factory Jabalpur",
    location: "Jabalpur, Madhya Pradesh",
    qualification: "Klasse X",
    score: "Note: 91%",
    duration: "2022–2023",
  },
] as const satisfies EducationEntry[];
