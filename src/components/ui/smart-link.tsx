"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "@/lib/utils";

type Props = {
  href: string | null;
  /** Shown when `href` has not been supplied yet. */
  placeholder: string;
  label?: string;
  download?: string;
  className?: string;
  children: ReactNode;
};

/**
 * A link when there is somewhere to go. Otherwise a button that says plainly
 * that the link has not been added, instead of leading nowhere.
 */
export function SmartLink({ href, placeholder, label, download, className, children }: Props) {
  const [note, setNote] = useState(0);
  useEffect(() => {
    if (!note) return;
    const id = setTimeout(() => setNote(0), 2600);
    return () => clearTimeout(id);
  }, [note]);

  if (href) {
    const external = href.startsWith("http");
    return (
      <a href={href} aria-label={label} download={download} className={className} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
        {children}
      </a>
    );
  }
  return (
    <span className="relative inline-flex">
      <button type="button" aria-label={label} className={cx(className, "opacity-85")} onClick={() => setNote((n) => n + 1)}>
        {children}
      </button>
      <span role="status">
        <AnimatePresence>
          {note > 0 && (
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-full left-0 z-20 mb-3 w-max max-w-56 rounded-lg bg-ice px-3 py-2 text-sm font-medium text-abyss shadow-xl"
            >
              {placeholder}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </span>
  );
}
