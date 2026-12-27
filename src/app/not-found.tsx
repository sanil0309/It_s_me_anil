import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="hero-bg grid min-h-svh place-items-center">
      <div className="shell text-center">
        <h1 className="heading">This page doesn&apos;t exist</h1>
        <p className="mx-auto mb-8 mt-4 max-w-md text-lg text-mist">The address may be mistyped, or the page may have moved.</p>
        <Link href="/" className="key key-primary">Go to the homepage</Link>
      </div>
    </main>
  );
}
