// src/app/registration/layout.tsx
import Link from "next/link";
import type { ReactNode } from "react";

const bar: React.CSSProperties = {
  display: "flex",
  gap: 18,
  padding: "14px 20px",
  background: "#0f172a",
  marginBottom: 24,
  borderRadius: 8,
  flexWrap: "wrap",
  alignItems: "center",
};

const link: React.CSSProperties = {
  color: "#e2e8f0",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: 15,
};

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 20, fontFamily: "system-ui, Arial, sans-serif" }}>
      <nav style={bar}>
        <span style={{ color: "#60a5fa", fontWeight: 800, marginRight: 10 }}>AIUB Registration</span>
        <Link href="/registration" style={link}>Home</Link>
        <Link href="/registration/courses" style={link}>Courses</Link>
        <Link href="/registration/courses/CSC-2106" style={link}>Course Detail</Link>
        <Link href="/registration/register" style={link}>Register</Link>
      </nav>
      {children}
    </div>
  );
}
