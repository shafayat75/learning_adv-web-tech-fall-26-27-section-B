// src/app/registration/page.tsx   -> Page 1 (Server Component)
import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

const card: React.CSSProperties = {
  border: "1px solid #d1d5db",
  borderRadius: 8,
  padding: 16,
  marginBottom: 20,
  background: "#f9fafb",
};

const rules = [
  "1. No duplicate — the course is not already registered.",
  "2. Prerequisite — every prerequisite must be in your completed courses.",
  `3. Seat limit — the course must have fewer than ${MAX_SEATS} students.`,
  `4. Credit limit — registered credits + course credits must be ${MAX_CREDITS} or less.`,
];

export default function HomePage() {
  return (
    <main>
      <h1>Welcome to AIUB Course Registration</h1>

      <section style={card}>
        <h2 style={{ marginTop: 0 }}>Student Information</h2>
        <p><b>Name:</b> {student.name}</p>
        <p><b>ID:</b> {student.id}</p>
        <p>
          <b>Completed courses:</b>{" "}
          {student.completed.length > 0 ? student.completed.join(", ") : "None"}
        </p>
      </section>

      <section style={card}>
        <h2 style={{ marginTop: 0 }}>Registration Rules</h2>
        <ol style={{ paddingLeft: 20, lineHeight: 1.9 }}>
          {rules.map((r) => (
            <li key={r} style={{ listStyle: "none" }}>{r}</li>
          ))}
        </ol>
      </section>

      <Link
        href="/registration/register"
        style={{
          display: "inline-block",
          background: "#2563eb",
          color: "#fff",
          padding: "10px 18px",
          borderRadius: 6,
          textDecoration: "none",
          fontWeight: 700,
        }}
      >
        Start Registration
      </Link>
    </main>
  );
}
