import type { ReactNode } from 'react'

/**
 * Set ikon garis buatan sendiri (24×24, stroke bulat) sebagai pengganti emoji di tombol & judul.
 * Warna mengikuti `currentColor`, ukuran mengikuti font (1.15em).
 */

const dot = (cx: number, cy: number, r = 1.3) => <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />

const ICONS = {
  gamepad: (
    <>
      <rect x="2.5" y="7" width="19" height="11" rx="5.5" />
      <path d="M7.5 10.5v4M5.5 12.5h4" />
      {dot(15.5, 13.5)}
      {dot(17.8, 11.2)}
    </>
  ),
  settings: (
    <>
      <path d="M4 6.5h9M18 6.5h2M4 12h3M11 12h9M4 17.5h11M19 17.5h1" />
      <circle cx="15.5" cy="6.5" r="2.2" />
      <circle cx="9" cy="12" r="2.2" />
      <circle cx="17" cy="17.5" r="2.2" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.5C10.5 5 8 4.5 4 4.8v13.4c4-.3 6.5.2 8 1.8 1.5-1.6 4-2.1 8-1.8V4.8c-4-.3-6.5.2-8 1.7Z" />
      <path d="M12 6.5V20" />
    </>
  ),
  bulb: (
    <>
      <path d="M9.5 17.5h5M10.5 20.5h3" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.2 1.1 2v.7h5v-.7c0-.8.4-1.5 1.1-2A6 6 0 0 0 12 3Z" />
    </>
  ),
  refresh: (
    <>
      <path d="M19.5 10A8 8 0 0 0 5.4 7.4L4 9" />
      <path d="M4 4.5V9h4.5" />
      <path d="M4.5 14a8 8 0 0 0 14.1 2.6L20 15" />
      <path d="M20 19.5V15h-4.5" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: (
    <>
      <path d="M9.9 5.8A9.7 9.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.6 3.4M6.3 7.4C3.9 9.1 2.5 12 2.5 12S6 18.5 12 18.5c1.7 0 3.2-.5 4.4-1.2" />
      <path d="M3.5 3.5l17 17M9.9 10a3 3 0 0 0 4.2 4.1" />
    </>
  ),
  flag: <path d="M5.5 21V4M5.5 4.5h12l-2.5 4 2.5 4h-12" />,
  scroll: (
    <>
      <path d="M6 3.5h9l4 4V20.5H6Z" />
      <path d="M15 3.5v4h4M9 11.5h7M9 15h7M9 8h3" />
    </>
  ),
  arrowRight: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  arrowLeft: <path d="M19.5 12h-15M10.5 6l-6 6 6 6" />,
  play: <path d="M8 5.5v13l10.5-6.5Z" fill="currentColor" />,
  dice: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      {dot(8.3, 8.3, 1.5)}
      {dot(15.7, 8.3, 1.5)}
      {dot(12, 12, 1.5)}
      {dot(8.3, 15.7, 1.5)}
      {dot(15.7, 15.7, 1.5)}
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <circle cx="17" cy="9" r="2.6" />
      <path d="M16.5 14.2A5 5 0 0 1 21.5 19" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      {dot(12, 12, 1.6)}
    </>
  ),
  timer: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.5v4l2.5 2.5M9.5 2.5h5M12 2.5V6" />
    </>
  ),
  repeat: (
    <>
      <path d="M17 2.5l3 3-3 3M4 11.5v-1.5a4.5 4.5 0 0 1 4.5-4.5H20" />
      <path d="M7 21.5l-3-3 3-3M20 12.5V14a4.5 4.5 0 0 1-4.5 4.5H4" />
    </>
  ),
  save: (
    <>
      <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3h10l3.5 3.5v13A1.5 1.5 0 0 1 18.5 21h-12A1.5 1.5 0 0 1 5 19.5Z" />
      <path d="M8.5 3v4.5h6V3M8.5 21v-6h7v6" />
    </>
  ),
  trash: <path d="M4 7h16M9.5 7V4h5v3M6 7l1 13.5h10L18 7M10 11v6M14 11v6" />,
  plug: <path d="M9 2.5v5M15 2.5v5M6 7.5h12v3a6 6 0 0 1-12 0ZM12 16.5v5" />,
  warning: (
    <>
      <path d="M10.3 4 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9.5v4" />
      {dot(12, 16.8, 1.2)}
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6" />
      {dot(12, 7.8, 1.2)}
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15.5" r="4.5" />
      <path d="M11.3 12.3 20 3.5M17 6.5l2.5 2.5M14.5 9l2 2" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3.5" />
      <circle cx="9" cy="9.5" r="2" />
      <path d="M21 16l-5-5-9.5 9" />
    </>
  ),
  sparkle: <path d="M12 3c.9 4.6 2.4 6.1 7 7-4.6.9-6.1 2.4-7 7-.9-4.6-2.4-6.1-7-7 4.6-.9 6.1-2.4 7-7ZM19 16.5c.3 1.6.9 2.2 2.5 2.5-1.6.3-2.2.9-2.5 2.5-.3-1.6-.9-2.2-2.5-2.5 1.6-.3 2.2-.9 2.5-2.5Z" />,
  mic: (
    <>
      <rect x="9" y="2.5" width="6" height="11.5" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4M8.5 21.5h7" />
    </>
  ),
  home: <path d="M3.5 11 12 3.5l8.5 7.5M5.5 9.5V20.5h13V9.5M10 20.5v-6h4v6" />,
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="7.5" r="4" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  check: <path d="M4.5 12.5l5 5L20 7" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  pause: <path d="M8.5 5.5v13M15.5 5.5v13" />,
  reset: <path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5L4.5 9M4.5 4.5V9H9" />,
  bell: (
    <>
      <path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7" />
      <path d="M10 20a2.2 2.2 0 0 0 4 0" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z" />
    </>
  ),
  robot: (
    <>
      <rect x="4" y="8" width="16" height="12" rx="4" />
      <path d="M12 4.5V8M2 13.5v3M22 13.5v3" />
      {dot(12, 3.5, 1.3)}
      {dot(9, 14, 1.5)}
      {dot(15, 14, 1.5)}
    </>
  ),
  bolt: <path d="M13.5 2.5 4.5 14h7l-1 7.5 9-11.5h-7Z" />,
  box: <path d="M3.5 7.5 12 3.5l8.5 4v9L12 20.5l-8.5-4ZM3.5 7.5 12 11.5l8.5-4M12 11.5v9" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10.5" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
  link: (
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  ),
  external: <path d="M14 4.5h5.5V10M19.5 4.5 11 13M17 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 4 18.5v-10A1.5 1.5 0 0 1 5.5 7H10" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof ICONS

export default function Icon({ name, className = '', title }: { name: IconName; className?: string; title?: string }) {
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {ICONS[name]}
    </svg>
  )
}

