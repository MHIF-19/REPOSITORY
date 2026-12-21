"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";

const links = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#work" },
  { label: "Journey", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 300);
  });

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: hidden ? -120 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1], delay: hidden ? 0 : 1.3 }}
      className="fixed inset-x-0 top-0 z-[80]"
    >
      <div className="border-b border-black/10 bg-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.1)] backdrop-blur-xl transition-colors duration-500">
        {/* links spread edge-to-edge like the reference */}
        <nav className="flex items-center justify-between px-6 py-5 md:px-16">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-black/75 transition-colors duration-300 hover:text-accent md:text-xs"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
