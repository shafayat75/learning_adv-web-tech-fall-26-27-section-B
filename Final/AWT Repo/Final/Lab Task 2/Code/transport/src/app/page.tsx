import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-100 p-4">
      <h1 className="text-2xl font-bold text-gray-900">Lab Task 3</h1>
      <Link href="/transport" className="text-blue-600 underline hover:text-blue-800">
        Apply for a Transport Pass
      </Link>
    </main>
  );
}
