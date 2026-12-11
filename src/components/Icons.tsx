import type { SVGProps } from "react";
import type { ServiceKey } from "@/lib/site";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function PhoneIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={2} {...props}>
      <path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 6.9 6.9l1.3-2 4 1.6V19a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function ArrowIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={2} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={2.4} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ShieldIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m8.8 12 2.3 2.3 4.2-4.6" />
    </svg>
  );
}

export function PinIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function BoltIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z" />
    </svg>
  );
}

export function StarIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="m12 2.6 2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.2l-5.8 3.2 1.2-6.5L2.6 9.4l6.5-.8L12 2.6Z" />
    </svg>
  );
}

export function GoogleG(props: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function ServiceIcon({ k, ...props }: P & { k: ServiceKey }) {
  switch (k) {
    case "repair":
      return (
        <svg viewBox="0 0 48 48" {...base} {...props}>
          <path d="M29.5 9.5a8 8 0 0 0-9.8 10.3L8.5 31a3.5 3.5 0 0 0 5 5l11.2-11.2a8 8 0 0 0 10.3-9.8l-5 5-4.6-1-1-4.6 5-5Z" />
        </svg>
      );
    case "new":
      return (
        <svg viewBox="0 0 48 48" {...base} {...props}>
          <rect x="7" y="20" width="26" height="16" rx="5" />
          <path d="M14 20v-5h5v5M24 20v-5h5v5M33 28h8M7 28H3" />
          <path d="M39 8v8M35 12h8" />
        </svg>
      );
    case "drainfield":
      return (
        <svg viewBox="0 0 48 48" {...base} {...props}>
          <path d="M4 12h40" />
          <path d="M8 22h32M8 30h32M8 38h32" strokeDasharray="3 3" />
          <path d="M24 12v26" />
        </svg>
      );
    case "aerobic":
      return (
        <svg viewBox="0 0 48 48" {...base} {...props}>
          <rect x="6" y="14" width="36" height="24" rx="6" />
          <circle cx="16" cy="30" r="2" />
          <circle cx="23" cy="25" r="2.5" />
          <circle cx="31" cy="30" r="1.8" />
          <circle cx="34" cy="22" r="1.4" />
          <path d="M18 14V8h12v6" />
        </svg>
      );
    case "pumps":
      return (
        <svg viewBox="0 0 48 48" {...base} {...props}>
          <rect x="14" y="16" width="20" height="24" rx="4" />
          <path d="M24 16V6h14M38 6v6" />
          <path d="M19 28a5 5 0 0 1 10 0" />
          <path d="M24 28l3-3" />
        </svg>
      );
    case "risers":
      return (
        <svg viewBox="0 0 48 48" {...base} {...props}>
          <path d="M4 16h40" />
          <rect x="15" y="10" width="18" height="30" rx="2" />
          <path d="M12 10h24M18 22h12M18 30h12" />
        </svg>
      );
  }
}

export function HomeIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M3.5 11 12 4l8.5 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </svg>
  );
}

export function ChatIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M4 5.5h16v10H9l-5 4v-14Z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </svg>
  );
}

export function WrenchIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M14.7 4.3a4.5 4.5 0 0 0-5.5 5.8L3.8 15.5a1.9 1.9 0 0 0 2.7 2.7l5.4-5.4a4.5 4.5 0 0 0 5.8-5.5l-2.8 2.8-2.4-.5-.5-2.4 2.7-2.9Z" />
    </svg>
  );
}

export function LayersIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4Z" />
      <path d="m3.5 12.5 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
    </svg>
  );
}
