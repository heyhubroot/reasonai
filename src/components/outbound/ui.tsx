import Link from "next/link";
import { brandIcons } from "@/data/tool-icons.generated";

export function Button({
  href,
  variant = "primary",
  size,
  children,
}: {
  href: string;
  variant?: "primary" | "secondary" | "light";
  size?: "lg";
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`rs-btn rs-btn--${variant}${size ? ` rs-btn--${size}` : ""}`}>
      {children}
    </Link>
  );
}

/** Section heading block. Serif title, plain lede. */
export function SectionHead({
  title,
  children,
  align = "left",
  id,
}: {
  title: string;
  children?: React.ReactNode;
  align?: "left" | "center" | "split";
  id?: string;
}) {
  return (
    <div className={`rs-head rs-head--${align}`}>
      <h2 className="rs-h2" id={id}>
        {title}
      </h2>
      {children && <p className="rs-lede">{children}</p>}
    </div>
  );
}

export type StageTone = "dawn" | "sky" | "lilac" | "mint" | "tide" | "bloom";

/**
 * Gradient environment. The gradient is the environment, the product UI is the subject:
 * the stage always keeps generous padding so the UI floats inside it and never touches an edge.
 */
export function GradientStage({ tone, className = "", children }: { tone: StageTone; className?: string; children: React.ReactNode }) {
  return (
    <div className={`gs gs--${tone} ${className}`}>
      <span className="gs__light" aria-hidden="true" />
      {children}
    </div>
  );
}

/** App frame for every product shot, so they read as one real product. */
export function Window({
  title,
  meta,
  className = "",
  children,
}: {
  title: React.ReactNode;
  meta?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`rs-win ${className}`}>
      <div className="rs-win__bar">
        <span className="rs-win__title">{title}</span>
        {meta && <span className="rs-win__meta">{meta}</span>}
      </div>
      {children}
    </div>
  );
}

/** ICP fit ring. Green above 80, amber above 60, grey below. */
export function Fit({ value, size = 44 }: { value: number; size?: number }) {
  const r = 15.5;
  const c = 2 * Math.PI * r;
  const tone = value >= 80 ? "hi" : value >= 60 ? "mid" : "lo";
  return (
    <span className={`rs-fit rs-fit--${tone}`} style={{ width: size, height: size, fontSize: Math.max(11, Math.round(size * 0.3)) }}>
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r={r} className="rs-fit__track" />
        <circle cx="18" cy="18" r={r} className="rs-fit__val" strokeDasharray={`${(value / 100) * c} ${c}`} />
      </svg>
      <span className="rs-fit__num">{value}</span>
    </span>
  );
}

export function BrandIcon({ id, size = 20 }: { id: string; size?: number }) {
  const icon = brandIcons[id];
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ fill: icon.hex }}>
      <path d={icon.path} />
    </svg>
  );
}

/** The Reason mark: a dot with a signal arc. */
export function Logo() {
  return (
    <span className="rs-logo">
      <svg viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
        <rect width="28" height="28" rx="8" fill="#0F1E36" />
        <circle cx="10" cy="18" r="3" fill="#7FE3DA" />
        <path d="M10 9.5a8.5 8.5 0 0 1 8.5 8.5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
      Reason
    </span>
  );
}
