import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line/60 py-8">
      <div className="shell flex flex-wrap items-center justify-between gap-4 text-mist">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <a href="#top" className="rounded-lg py-2 font-medium text-ice underline decoration-electric decoration-2 underline-offset-4">
          Back to the keyboard
        </a>
      </div>
    </footer>
  );
}
