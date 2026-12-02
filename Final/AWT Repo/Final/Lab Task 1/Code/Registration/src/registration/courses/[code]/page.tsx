// src/app/registration/courses/[code]/page.tsx   -> Page 3 (Server Component)
import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

const card: React.CSSProperties = {
  border: "1px solid #d1d5db",
  borderRadius: 8,
  padding: 20,
  background: "#f9fafb",
  maxWidth: 560,
};

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params; // params is a Promise in Next.js 15

  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);
  if (!course) notFound(); // unknown code -> 404 page

  const isFull = course.enrolled >= MAX_SEATS;
  const eligible = course.prereq.every((p) => student.completed.includes(p));
  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <main>
      <h1>{course.code} — {course.name}</h1>

      <section style={card}>
        <p><b>Course code:</b> {course.code}</p>
        <p><b>Course name:</b> {course.name}</p>
        <p><b>Credits:</b> {course.credits}</p>
        <p><b>Prerequisite:</b> {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
        <p><b>Seats:</b> {course.enrolled} / {MAX_SEATS}</p>
        <p>
          <b>Status:</b>{" "}
          <span style={{ color: isFull ? "#dc2626" : "#15803d", fontWeight: 700 }}>
            {isFull ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}
          </span>
        </p>

        <p style={{ marginTop: 16, fontWeight: 800, color: eligible ? "#15803d" : "#dc2626" }}>
          {eligible ? "Eligible" : `Not eligible: missing ${missing} for this student`}
        </p>
      </section>

      <p style={{ marginTop: 20 }}>
        <Link href="/registration/courses" style={{ color: "#2563eb" }}>← Back to all courses</Link>
      </p>
    </main>
  );
}
