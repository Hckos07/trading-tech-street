'use client'

import { Activity, ArrowUpRight, BookOpen, MessageCircle, ShieldCheck } from 'lucide-react'
import { useInView } from 'motion/react'
import { useRef } from 'react'

function useAnimationVisibility() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref)
  return { ref, 'data-animating': isInView }
}

const candles = [
  [68, 17, 11, 1], [62, 19, 13, 1], [58, 14, 8, 0], [55, 22, 14, 1],
  [51, 20, 12, 1], [53, 17, 10, 0], [47, 23, 14, 1], [43, 18, 11, 1],
  [46, 15, 9, 0], [39, 25, 16, 1], [35, 19, 12, 1], [39, 17, 10, 0],
  [33, 21, 13, 1], [30, 17, 11, 1], [34, 19, 12, 0], [27, 23, 15, 1],
  [23, 18, 11, 1], [27, 20, 12, 0], [21, 23, 14, 1], [17, 18, 11, 1],
  [22, 20, 13, 0], [16, 22, 14, 1],
]

export function MarketPulse() {
  const visibility = useAnimationVisibility()
  return <div className="market-pulse" aria-hidden="true" {...visibility}>
    <div className="pulse-topline"><div className="pulse-brand"><span className="pulse-brand-icon"><Activity size={15} /></span><span>MARKET PULSE <small> / THE TRADER&apos;S PERSPECTIVE</small></span></div><span className="pulse-top-right">EDUCATIONAL VISUAL</span></div>
    <div className="pulse-heading"><div><span className="pulse-overline">A CLEARER WAY TO SEE THE MARKET</span><strong>Perspective changes everything<span>.</span></strong></div><ArrowUpRight size={21} /></div>
    <div className="pulse-chart">
      <div className="pulse-zone pulse-zone-top"><span>MARKET STRUCTURE</span></div>
      <div className="pulse-zone pulse-zone-bottom"><span>AREA OF INTEREST</span></div>
      <div className="pulse-candles">{candles.map(([top, wick, body, up], index) => <span className={`pulse-candle ${up ? 'is-up' : 'is-down'}`} key={index} style={{ top: `${top}%`, height: `${wick}%` }}><i style={{ height: `${body / wick * 100}%` }} /></span>)}</div>
      <svg className="pulse-trace" viewBox="0 0 600 300" preserveAspectRatio="none" fill="none"><path d="M0 255 L45 242 L72 246 L110 220 L142 226 L180 203 L210 212 L250 176 L278 184 L318 157 L350 166 L386 132 L421 139 L458 108 L489 119 L526 82 L560 91 L600 60" /></svg>
      <div className="pulse-crosshair"><span /></div>
      <div className="pulse-chart-note"><span className="pulse-note-dot" /> OBSERVE THE STRUCTURE</div>
    </div>
    <div className="pulse-footer"><span>CONTEXT <i /> DISCIPLINE <i /> PROCESS</span><span>ILLUSTRATIVE ONLY</span></div>
    <div className="pulse-float pulse-float-top"><span className="pulse-float-icon"><Activity size={17} /></span><span><small>THE MINDSET</small><strong>Think in probabilities</strong></span></div>
    <div className="pulse-float pulse-float-bottom"><span className="pulse-float-icon"><ShieldCheck size={17} /></span><span><small>THE FOUNDATION</small><strong>Risk comes first</strong></span></div>
  </div>
}

export function ConceptStrip() {
  const items = ['MARKET STRUCTURE', 'RISK MANAGEMENT', 'TRADING PSYCHOLOGY', 'SHARED PERSPECTIVE', 'INDEPENDENT THINKING']
  const visibility = useAnimationVisibility()
  return <div className="concept-strip" {...visibility} aria-label="Our focus: market structure, risk management, trading psychology, shared perspective and independent thinking"><div className="concept-track" aria-hidden="true">{[0, 1].map(copy => <div className="concept-group" key={copy}>{items.map(item => <span key={item}><i />{item}</span>)}</div>)}</div></div>
}

export function BenefitVisual({ index }: { index: number }) {
  const visibility = useAnimationVisibility()
  return <div className={`benefit-visual benefit-visual-${index}`} aria-hidden="true" {...visibility}><span /><span /><span /><span /><span /><span /><span /><span /></div>
}

export function CommunityNetwork() {
  const visibility = useAnimationVisibility()
  return <div className="community-network" aria-hidden="true" {...visibility}><div className="network-ring network-ring-one" /><div className="network-ring network-ring-two" /><div className="network-line network-line-one" /><div className="network-line network-line-two" /><div className="network-line network-line-three" /><div className="network-node network-node-main"><Activity size={25} /></div><div className="network-node network-node-one"><BookOpen size={17} /></div><div className="network-node network-node-two"><MessageCircle size={17} /></div><div className="network-node network-node-three"><ShieldCheck size={17} /></div><span className="network-caption">KNOWLEDGE IS BETTER SHARED</span></div>
}
