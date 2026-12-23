import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-ink px-6 pt-44 pb-24 text-center text-cream">
      <h1 className="font-display text-4xl">Page not found</h1>
      <Link className="mt-8 inline-block font-sans text-gold" to="/">Return home →</Link>
    </main>
  );
}
