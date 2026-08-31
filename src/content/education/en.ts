import type { EducationEntry } from "../types";

export default [
  {
    institution: "Lovely Professional University",
    location: "Punjab, India",
    qualification: "B.Tech – Computer Science & Engineering (AI & ML)",
    score: "CGPA: 8.0/10.0",
    duration: "2025–2029",
    coursework: ["DSA", "DBMS", "OOP", "Computer Networks", "Operating Systems", "AI"],
  },
  {
    institution: "PM SHRI Kendriya Vidyalaya Vehicle Factory Jabalpur",
    location: "Jabalpur, Madhya Pradesh",
    qualification: "Class XII",
    score: "Percentage: 78%",
    duration: "2024–2025",
  },
  {
    institution: "PM SHRI Kendriya Vidyalaya Vehicle Factory Jabalpur",
    location: "Jabalpur, Madhya Pradesh",
    qualification: "Class X",
    score: "Percentage: 91%",
    duration: "2022–2023",
  },
] as const satisfies EducationEntry[];
