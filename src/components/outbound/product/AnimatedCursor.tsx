"use client";

import { m } from "framer-motion";

/** The demo pointer. Position is driven by the script; `clicks` bumps on every click to replay the ripple. */
export function AnimatedCursor({ x, y, visible, clicks }: { x: number; y: number; visible: boolean; clicks: number }) {
  return (
    <m.div
      className="ac"
      aria-hidden="true"
      initial={false}
      animate={{ x, y, opacity: visible ? 1 : 0 }}
      transition={{ x: { type: "spring", stiffness: 90, damping: 18 }, y: { type: "spring", stiffness: 90, damping: 18 }, opacity: { duration: 0.25 } }}
    >
      {clicks > 0 && (
        <m.span key={clicks} className="ac__ripple" initial={{ scale: 0.2, opacity: 0.55 }} animate={{ scale: 1.8, opacity: 0 }} transition={{ duration: 0.55, ease: "easeOut" }} />
      )}
      <m.svg key={`p${clicks}`} viewBox="0 0 24 24" width="22" height="22" initial={{ scale: clicks ? 0.82 : 1 }} animate={{ scale: 1 }} transition={{ duration: 0.18 }}>
        <path d="M5 3l14 7.5-6.2 1.6L10 18.5 5 3Z" fill="#0F1E36" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      </m.svg>
    </m.div>
  );
}
