type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24" };

export const Paw = ({ className, style }: P & { style?: React.CSSProperties }) => (
  <svg className={className} style={style} viewBox="0 0 64 64" aria-hidden="true">
    <ellipse cx="17" cy="24" rx="6" ry="8" transform="rotate(-18 17 24)" />
    <ellipse cx="28" cy="14" rx="6" ry="8.5" />
    <ellipse cx="40" cy="14" rx="6" ry="8.5" />
    <ellipse cx="51" cy="24" rx="6" ry="8" transform="rotate(18 51 24)" />
    <path d="M34 30c-9 0-17 9-17 17 0 6 5 8 9 8 3 0 5-2 8-2s5 2 8 2c4 0 9-2 9-8 0-8-8-17-17-17z" />
  </svg>
);

export const Syringe = (p: P) => (
  <svg {...base} {...p} aria-hidden="true"><path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6" /></svg>
);
export const Scissors = (p: P) => (
  <svg {...base} {...p} aria-hidden="true"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" /></svg>
);
export const Drop = (p: P) => (
  <svg {...base} {...p} aria-hidden="true"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" /><path d="M9 15a3 3 0 0 0 3 3" /></svg>
);
export const Stetho = (p: P) => (
  <svg {...base} {...p} aria-hidden="true"><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /><path d="M8 15a6 6 0 0 0 12 0v-3" /><circle cx="20" cy="10" r="2" /></svg>
);
export const Arrow = (p: P) => (
  <svg {...base} strokeWidth={2.2} {...p} aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Phone = (p: P) => (
  <svg {...base} {...p} aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
);
export const Mail = (p: P) => (
  <svg {...base} {...p} aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m22 7-10 6L2 7" /></svg>
);
export const Pin = (p: P) => (
  <svg {...base} {...p} aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>
);
export const Heart = (p: P) => (
  <svg {...base} {...p} aria-hidden="true"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z" /></svg>
);
export const Calendar = (p: P) => (
  <svg {...base} {...p} aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
);
export const WhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p} aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7a11.8 11.8 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.3z" /></svg>
);
export const Bone = (p: P & { style?: React.CSSProperties }) => (
  <svg viewBox="0 0 64 32" fill="currentColor" {...p} aria-hidden="true"><path d="M12 4a7 7 0 0 1 6.6 4.7h26.8A7 7 0 1 1 52 16a7 7 0 1 1-6.6 7.3H18.6A7 7 0 1 1 12 16a7 7 0 1 1 0-12z" /></svg>
);
export const PawSolid = (p: P & { style?: React.CSSProperties }) => (
  <svg viewBox="0 0 64 64" fill="currentColor" {...p} aria-hidden="true">
    <ellipse cx="15" cy="25" rx="6.5" ry="8.5" transform="rotate(-20 15 25)" />
    <ellipse cx="27" cy="13" rx="6.5" ry="9" />
    <ellipse cx="41" cy="13" rx="6.5" ry="9" />
    <ellipse cx="53" cy="25" rx="6.5" ry="8.5" transform="rotate(20 53 25)" />
    <path d="M34 31c-10 0-18 9.5-18 18 0 6 5 9 10 9 3 0 5.5-2 8-2s5 2 8 2c5 0 10-3 10-9 0-8.5-8-18-18-18z" />
  </svg>
);
