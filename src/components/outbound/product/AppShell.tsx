"use client";

import { AnimatePresence, m } from "framer-motion";

export type NavId = "overview" | "prospects" | "intelligence" | "campaigns" | "replies" | "analytics";

const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const icons: Record<NavId, React.ReactNode> = {
  overview: <path d="M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z" {...s} />,
  prospects: (
    <>
      <circle cx="9" cy="8" r="3.5" {...s} />
      <path d="M3 20c.7-3.4 3-5.2 6-5.2s5.3 1.8 6 5.2M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.6.6 2.6 2.3 3 5.2" {...s} />
    </>
  ),
  intelligence: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" {...s} />,
  campaigns: <path d="M4 12l16-8-6 16-2.5-6.5L4 12ZM11.5 13.5 20 4" {...s} />,
  replies: <path d="M4 5h16v11H9l-5 4V5Z" {...s} />,
  analytics: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" {...s} />,
};

export const navItems: { id: NavId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "prospects", label: "Prospects" },
  { id: "intelligence", label: "Intelligence" },
  { id: "campaigns", label: "Campaigns" },
  { id: "replies", label: "Replies" },
  { id: "analytics", label: "Analytics" },
];

/**
 * The app frame shared by the hero demo and the clickable workspace.
 * With onNav the sidebar is real buttons; without it (scripted demo) it is inert markup.
 */
export function AppShell({
  view,
  onNav,
  children,
  className = "",
}: {
  view: NavId;
  onNav?: (v: NavId) => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`ax ${className}`}>
      <aside className="ax-side">
        <div className="ax-ws">
          <span className="ax-ws__mark" aria-hidden="true">
            N
          </span>
          <span>
            Northpoint Growth
            <small>Workspace</small>
          </span>
        </div>
        <nav aria-label={onNav ? "Product sections" : undefined} className="ax-nav">
          {navItems.map((n) => {
            const inner = (
              <>
                <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                  {icons[n.id]}
                </svg>
                {n.label}
                {n.id === "replies" && <b className="ax-count">12</b>}
              </>
            );
            const cls = `ax-nav__item${view === n.id ? " is-on" : ""}`;
            return onNav ? (
              <button key={n.id} type="button" className={cls} aria-current={view === n.id ? "page" : undefined} onClick={() => onNav(n.id)}>
                {inner}
              </button>
            ) : (
              <span key={n.id} className={cls} data-cursor={`nav-${n.id}`}>
                {inner}
              </span>
            );
          })}
        </nav>
        <div className="ax-side__foot">
          <span>Research credits</span>
          <i>
            <b style={{ width: "62%" }} />
          </i>
          <small>1,240 of 2,000 left</small>
        </div>
      </aside>
      <div className="ax-main">{children}</div>
    </div>
  );
}

/** Cross-fades between product views. Keyed so the outgoing view leaves before the new one arrives. */
export function ViewSwap({ k, children, className = "" }: { k: string; children: React.ReactNode; className?: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.div
        key={k}
        className={`ax-swap ${className}`}
        initial={{ opacity: 0, y: 10, filter: "blur(3px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -6, filter: "blur(2px)" }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </m.div>
    </AnimatePresence>
  );
}
