import type { ReactNode } from 'react'

/** Tautan ke situs luar, dibuka di tab baru. */
export default function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children} ↗
    </a>
  )
}
