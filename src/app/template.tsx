"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

/** Runs on every route change, giving pages a soft crossfade. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {children}
    </motion.div>
  );
}
