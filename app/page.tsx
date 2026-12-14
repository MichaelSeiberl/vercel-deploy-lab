// Read at build time: Next.js inlines NEXT_PUBLIC_* values, so the access must be literal.
// `||` (not `??`) so that an empty string also falls back.
const greeting = process.env.NEXT_PUBLIC_GREETING || "Hello from Vercel";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 p-8">
      <h1 className="text-4xl font-semibold tracking-tight">{greeting}</h1>
      <p className="text-xl">Built during the Building with AI agents course.</p>
      <p className="text-lg text-zinc-600">2026-12-14</p>
    </main>
  );
}
