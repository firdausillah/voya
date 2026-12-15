import { useEffect } from 'react'

/** Selama komponen tampil, sembunyikan navigasi & footer supaya layar fokus ke aktivitas. */
export function useFocusMode(on = true) {
  useEffect(() => {
    if (!on) return
    document.body.classList.add('in-game')
    return () => document.body.classList.remove('in-game')
  }, [on])
}
