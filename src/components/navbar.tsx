"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cx } from "@/lib/utils";

const ids = navItems.map((n) => n.id);

export function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    media.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3">
      <nav aria-label="Main" className="shell glass flex items-center justify-between rounded-2xl !bg-deep/75 py-2 pl-5 pr-2">
        <a href="#top" className="font-display text-xl font-bold" onClick={() => setOpen(false)}>
          {site.name}
        </a>
        <ul className="hidden gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className={cx("relative block rounded-xl px-4 py-2.5 font-medium transition-colors hover:text-ice", active === item.id ? "text-ice" : "text-mist")}
              >
                {active === item.id && (
                  <motion.span layoutId="nav-key" className="absolute inset-0 -z-10 rounded-xl bg-electric/30 shadow-[inset_0_-3px_0_#3b7bff]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          ref={toggle}
          type="button"
          className="grid size-11 place-items-center rounded-xl lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="shell mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-line bg-deep p-3 shadow-2xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
          >
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3.5 font-display text-xl font-medium active:bg-panel">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
