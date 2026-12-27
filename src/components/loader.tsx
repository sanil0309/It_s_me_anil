import { site } from "@/data/site";

export function Loader({ done }: { done: boolean }) {
  return (
    <div className="loader" data-done={done} role="status" aria-label="Loading" aria-hidden={done}>
      <div className="flex gap-3" aria-hidden="true">
        {[...site.name.toUpperCase()].map((letter, i) => (
          <span key={i} className="loader-key" style={{ "--i": i } as React.CSSProperties}>
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
}
