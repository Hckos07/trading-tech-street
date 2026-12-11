'use client'

import { motion, useReducedMotion } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'
import { Check, Copy, Menu, X } from 'lucide-react'
import type { ReactNode } from 'react'

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

const navigation = [
  ['Home', '/'], ['Our approach', '/approach'], ['VIP community', '/community'],
]

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  return <div className="mobile-menu">
    <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    {open && <motion.nav id="mobile-navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="mobile-nav" aria-label="Mobile navigation">{navigation.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}<Link className="mobile-join" href="/community#join" onClick={() => setOpen(false)}>Explore VIP access ↗</Link></motion.nav>}
  </div>
}

export function CopyCode({ code }: { code: string }) {
  const [status, setStatus] = useState('')
  async function copy() {
    try { await navigator.clipboard.writeText(code); setStatus('Copied') } catch { setStatus('Copy unavailable') }
  }
  return <div className="copy-row"><span>{code}</span><button onClick={copy} aria-label="Copy referral code">{status === 'Copied' ? <Check size={16} /> : <Copy size={16} />}</button><span aria-live="polite">{status}</span></div>
}
