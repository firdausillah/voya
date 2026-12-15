/**
 * Logo resmi VOYA, dipotong dari lembar gaya logo di _refrence/ (lihat brand-src/cut_logos.py).
 * - header: simbol + wordmark, untuk topbar
 * - full:   wordmark + tagline, untuk area besar
 * Latar sudah transparan; dirancang untuk latar terang.
 */
const LOGOS = {
  header: { src: '/brand/logo-header.webp', width: 362, height: 117 },
  full: { src: '/brand/logo-full.webp', width: 514, height: 223 },
} as const

export default function Logo({ variant = 'header', className = '' }: { variant?: keyof typeof LOGOS; className?: string }) {
  const l = LOGOS[variant]
  return <img className={`logo logo-${variant} ${className}`} src={l.src} width={l.width} height={l.height} alt="VOYA" />
}
