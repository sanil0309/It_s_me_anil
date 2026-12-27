import { brandPaths, type BrandName } from "./brand-paths";

export function BrandIcon({ name, size = 22, className }: { name: BrandName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
      <path d={brandPaths[name]} />
    </svg>
  );
}
