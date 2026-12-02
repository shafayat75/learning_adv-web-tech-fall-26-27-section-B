// src/app/registration/components/RegisteredList.tsx
// Component 2: the registered-courses panel + Drop buttons
import type { Course } from "../data";
import { MAX_CREDITS } from "../data";

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

export default function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <section style={panel}>
      <h2 style={{ marginTop: 0 }}>Registered Courses</h2>

      {registered.length === 0 ? (
        <p style={{ color: "#6b7280" }}>No courses registered yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {registered.map((c) => (
            <li key={c.code} style={item}>
              <span>
                <b>{c.code}</b> — {c.name} ({c.credits} cr)
              </span>
              <button onClick={() => onDrop(c.code)} style={dropBtn}>
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}

      <p style={{ marginTop: 14, fontWeight: 800, fontSize: 17 }}>
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </section>
  );
}

const panel: React.CSSProperties = {
  border: "1px solid #d1d5db",
  borderRadius: 8,
  padding: 16,
  background: "#f9fafb",
  marginTop: 28,
};

const item: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "8px 0",
  borderBottom: "1px solid #e5e7eb",
};

const dropBtn: React.CSSProperties = {
  background: "#dc2626",
  color: "#fff",
  border: "none",
  borderRadius: 5,
  padding: "5px 12px",
  cursor: "pointer",
  fontWeight: 700,
};
