"use client";

// src/app/registration/register/page.tsx   -> Page 4 (Client Component)
import { useState } from "react";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
} from "../data";
import CourseRow from "../components/CourseRow";
import RegisteredList from "../components/RegisteredList";

type Message = { text: string; type: "success" | "error" } | null;

export default function RegisterPage() {
  // ---------------- STATE ----------------
  const [courses, setCourses] = useState<Course[]>(initialCourses); // live seats
  const [registered, setRegistered] = useState<Course[]>([]);       // taken courses
  const [message, setMessage] = useState<Message>(null);            // latest message only

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  // ---------------- TAKE : THE FOUR CHECKS ----------------
  const handleTake = (code: string) => {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // RULE 1 — no duplicate
    if (registered.some((c) => c.code === course.code)) {
      setMessage({ text: `You have already taken ${course.code}.`, type: "error" });
      return;
    }

    // RULE 2 — prerequisite
    const prereqOk = course.prereq.every((p) => student.completed.includes(p));
    if (!prereqOk) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // RULE 3 — seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        type: "error",
      });
      return;
    }

    // RULE 4 — credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // ---------------- ALL RULES PASSED : immutable updates ----------------
    const updatedCourse = { ...course, enrolled: course.enrolled + 1 };
    setCourses(courses.map((c) => (c.code === code ? updatedCourse : c)));
    setRegistered([...registered, updatedCourse]);
    setMessage({ text: `${course.code} registered successfully.`, type: "success" });
  };

  // ---------------- DROP ----------------
  const handleDrop = (code: string) => {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c))
    );
    setMessage({ text: `${code} dropped. Seat returned.`, type: "success" });
  };

  // ---------------- UI ----------------
  return (
    <main>
      <h1>Course Registration</h1>

      <section style={info}>
        <b>{student.name}</b> ({student.id}) — Completed:{" "}
        {student.completed.length > 0 ? student.completed.join(", ") : "None"}
      </section>

      {/* message area : only the latest message, green / red */}
      {message && (
        <p
          style={{
            padding: "10px 14px",
            borderRadius: 6,
            fontWeight: 700,
            color: message.type === "success" ? "#166534" : "#991b1b",
            background: message.type === "success" ? "#dcfce7" : "#fee2e2",
            border: `1px solid ${message.type === "success" ? "#86efac" : "#fca5a5"}`,
          }}
        >
          {message.text}
        </p>
      )}

      <table style={{ borderCollapse: "collapse", width: "100%", marginTop: 16 }}>
        <thead>
          <tr>
            <th style={th}>Code</th>
            <th style={th}>Name</th>
            <th style={th}>Credits</th>
            <th style={th}>Prerequisite</th>
            <th style={th}>Seats</th>
            <th style={th}>Status</th>
            <th style={th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <CourseRow key={c.code} course={c} onTake={handleTake} />
          ))}
        </tbody>
      </table>

      <RegisteredList
        registered={registered}
        totalCredits={totalCredits}
        onDrop={handleDrop}
      />
    </main>
  );
}

const th: React.CSSProperties = {
  border: "1px solid #cbd5e1",
  padding: "8px 10px",
  background: "#e2e8f0",
  textAlign: "left",
};

const info: React.CSSProperties = {
  display: "block",
  border: "1px solid #d1d5db",
  borderRadius: 8,
  padding: 12,
  background: "#f9fafb",
  marginBottom: 16,
};
