export type SignalKind = "location" | "hiring" | "launch" | "market" | "leadership" | "funding" | "tech" | "growth";

const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const paths: Record<SignalKind, React.ReactNode> = {
  location: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" {...s} />
      <circle cx="12" cy="10" r="2.3" {...s} />
    </>
  ),
  hiring: (
    <>
      <circle cx="10" cy="8" r="3.5" {...s} />
      <path d="M3.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M18.5 8v6M15.5 11h6" {...s} />
    </>
  ),
  launch: <path d="M5 19l3.5-1 9-9a2.5 2.5 0 0 0-3.5-3.5l-9 9L4 18.5ZM13 7l3.5 3.5" {...s} />,
  market: (
    <>
      <circle cx="12" cy="12" r="8.5" {...s} />
      <path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17" {...s} />
    </>
  ),
  leadership: <path d="M4 18h16M5 18l-1-10 5 4 3-6 3 6 5-4-1 10" {...s} />,
  funding: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="2" {...s} />
      <circle cx="12" cy="12" r="2.5" {...s} />
    </>
  ),
  tech: <path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4M13.5 5.5l-3 13" {...s} />,
  growth: <path d="M4 17l5.5-5.5 3.5 3.5L20 8M15 8h5v5" {...s} />,
};

export function SignalIcon({ kind, size = 16 }: { kind: SignalKind; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {paths[kind]}
    </svg>
  );
}
