type P = { className?: string };

const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function IconCompteRendu({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M13 6h16l8 8v26a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
      <path d="M29 6v8h8" />
      <path d="M17 24h14M17 30h14M17 36h8" />
    </svg>
  );
}

export function IconMail({ className }: P) {
  return (
    <svg {...base} className={className}>
      <rect x="6" y="11" width="36" height="26" rx="3" />
      <path d="m8 14 16 12 16-12" />
    </svg>
  );
}

export function IconCourriers({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M8 16a2 2 0 0 1 2-2h10l4 4h14a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V16Z" />
      <path d="M16 28h16M16 33h10" />
    </svg>
  );
}
