// src/app/registration/components/CourseRow.tsx
// Component 1: one offered course + its Take button (receives data via typed props)
import type { Course } from "../data";
import { MAX_SEATS } from "../data";

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

export default function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled >= MAX_SEATS;

  return (
    <tr>
      <td style={td}>{course.code}</td>
      <td style={td}>{course.name}</td>
      <td style={td}>{course.credits}</td>
      <td style={td}>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td style={td}>{course.enrolled} / {MAX_SEATS}</td>
      <td style={{ ...td, color: isFull ? "#dc2626" : "#15803d", fontWeight: 700 }}>
        {isFull ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}
      </td>
      <td style={td}>
        <button onClick={() => onTake(course.code)} style={takeBtn}>
          Take
        </button>
      </td>
    </tr>
  );
}

const td: React.CSSProperties = { border: "1px solid #cbd5e1", padding: "8px 10px" };

const takeBtn: React.CSSProperties = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: 5,
  padding: "6px 14px",
  cursor: "pointer",
  fontWeight: 700,
};
