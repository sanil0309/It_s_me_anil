"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="hero-bg grid min-h-svh place-items-center">
      <div className="shell text-center">
        <h1 className="heading">This page didn&apos;t load</h1>
        <p className="mx-auto mb-8 mt-4 max-w-md text-lg text-mist">Something failed while drawing it. Loading it again usually fixes this.</p>
        <button type="button" onClick={reset} className="key key-primary">Load again</button>
      </div>
    </main>
  );
}
