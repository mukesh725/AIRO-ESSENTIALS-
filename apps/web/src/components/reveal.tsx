"use client";

import { motion } from "framer-motion";
import { motionPreset } from "@airo/ui";

export function Reveal({
  children,
  delay = 0
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ ...motionPreset, delay }}
    >
      {children}
    </motion.div>
  );
}
