// src/app/registration/courses/page.tsx   -> Page 2 (Server Component)
import Link from "next/link";
import { initialCourses, MAX_SEATS, toSlug } from "../data";

const th: React.CSSProperties = {
  border: "1px solid #cbd5e1",
  padding: "8px 10px",
  background: "#e2e8f0",
  textAlign: "left",
};
const td: React.CSSProperties = { border: "1px solid #cbd5e1", padding: "8px 10px" };

export default function CoursesPage() {
  return (
    <main>
      <h1>Offered Courses ({initialCourses.length})</h1>

      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={th}>Code</th>
            <th style={th}>Name</th>
            <th style={th}>Credits</th>
            <th style={th}>Prerequisite</th>
            <th style={th}>Seats</th>
            <th style={th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((c) => {
            const isFull = c.enrolled >= MAX_SEATS;
            return (
              <tr key={c.code}>
                <td style={td}>
                  <Link href={`/registration/courses/${toSlug(c.code)}`} style={{ color: "#2563eb", fontWeight: 700 }}>
                    {c.code}
                  </Link>
                </td>
                <td style={td}>{c.name}</td>
                <td style={td}>{c.credits}</td>
                <td style={td}>{c.prereq.length > 0 ? c.prereq.join(", ") : "None"}</td>
                <td style={td}>{c.enrolled} / {MAX_SEATS}</td>
                <td style={{ ...td, color: isFull ? "#dc2626" : "#15803d", fontWeight: 700 }}>
                  {isFull ? "FULL" : `${MAX_SEATS - c.enrolled} seats left`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </main>
  );
}
