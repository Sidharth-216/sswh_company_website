import React, { useEffect, useRef, useState } from 'react'
import { teamMembers, TeamMember } from '@/data/teamData'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const AUTO_SCROLL_PX_PER_SEC = 38

function wrapOffset(offset: number, loopWidth: number): number {
  if (loopWidth <= 0) return 0
  return ((offset % loopWidth) + loopWidth) % loopWidth
}

export const TeamSection: React.FC = () => {
  const revealRef = useScrollReveal<HTMLElement>()
  const trackRef = useRef<HTMLDivElement>(null)
  const offsetRef = useRef(0)
  const isHoveredRef = useRef(false)
  const isDraggingRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragStartOffsetRef = useRef(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  // Duplicate team array to create a seamless infinite loop marquee
  const extendedTeam: TeamMember[] = [...teamMembers, ...teamMembers]

  const applyTransform = () => {
    const track = trackRef.current
    if (!track) return
    const loopWidth = track.scrollWidth / 2
    offsetRef.current = wrapOffset(offsetRef.current, loopWidth)
    track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`
  }

  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const tick = (now: number) => {
      const dtSec = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (
        !isHoveredRef.current &&
        !isDraggingRef.current &&
        !reducedMotionQuery.matches
      ) {
        offsetRef.current += AUTO_SCROLL_PX_PER_SEC * dtSec
        applyTransform()
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const handleMouseEnter = () => {
    isHoveredRef.current = true
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    isHoveredRef.current = false
    isDraggingRef.current = false
    setIsHovered(false)
    setIsDragging(false)
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    isHoveredRef.current = true
    isDraggingRef.current = true
    setIsHovered(true)
    setIsDragging(true)
    dragStartXRef.current = event.clientX
    dragStartOffsetRef.current = offsetRef.current
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return
    const deltaX = event.clientX - dragStartXRef.current
    offsetRef.current = dragStartOffsetRef.current - deltaX
    applyTransform()
  }

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return
    isDraggingRef.current = false
    setIsDragging(false)
    if (event.pointerType !== 'mouse') {
      isHoveredRef.current = false
      setIsHovered(false)
    }
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const horizontalDelta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.shiftKey
          ? event.deltaY
          : 0
    if (horizontalDelta === 0) return
    event.preventDefault()
    offsetRef.current += horizontalDelta
    applyTransform()
  }

  return (
    <section ref={revealRef} id="team" className="landing-section-anchor relative z-10 bg-[#05090b] py-20 lg:py-28 border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#73B9EE] font-mono text-[11px] uppercase tracking-[0.2em] mb-3">
              <span>// THE TEAM BEHIND THE SYSTEM</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-light tracking-tight mb-5">
              Built by the team engineering the next generation of water intelligence.
            </h2>
            <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed font-light">
              A multidisciplinary team combining software, IoT, engineering, research and intelligent water-management systems.
            </p>
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#ADD8E6]">
            {isHovered ? 'PAUSED · DRAG WITH CURSOR TO MOVE' : 'HOVER TO PAUSE · DRAG TO EXPLORE'}
          </div>
        </div>
      </div>

      {/* Interactive Continuous Sliding Carousel Container */}
      <div
        data-testid="team-carousel"
        data-paused={isHovered ? 'true' : 'false'}
        className={`relative w-full overflow-hidden select-none py-2 touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onWheel={handleWheel}
      >
        {/* Continuous Marquee Track */}
        <div
          ref={trackRef}
          data-testid="team-marquee-track"
          className="flex w-max items-stretch gap-6 px-4 will-change-transform"
        >
          {extendedTeam.map((member, index) => (
            <div
              key={`${member.id}-${index}`}
              className="w-[290px] sm:w-[340px] md:w-[380px] lg:w-[410px] shrink-0 flex flex-col justify-between bg-slate-950/80 border border-white/10 hover:border-[#5494DA]/50 rounded-sm p-6 transition-all duration-1000 backdrop-blur-sm group"
            >
              <div>
                {/* Card Header Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#87CEEB] font-semibold bg-[#2F4F4F] px-2.5 py-1 rounded border border-[#ADD8E6]/35">
                    {member.badge}
                  </span>

                </div>

                {/* Member Photo Frame */}
                <div className="relative w-full aspect-[4/4.6] rounded-sm overflow-hidden mb-5 bg-[#1b3030] border border-[#ADD8E6]/20 group-hover:border-[#87CEEB]/60 transition-colors">
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    className="w-full h-full object-cover object-top contrast-[1.04] transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1b3030]/75 via-transparent to-transparent" />
                </div>

                {/* Member Meta */}
                <h3 className="font-serif text-2xl text-[#F5F5DC] font-normal tracking-tight mb-1">
                  {member.name}
                </h3>

                {/* Role Display */}
                <div className="text-xs font-mono uppercase tracking-[0.12em] text-[#87CEEB] font-semibold mb-3">
                  {member.role}
                </div>

                {/* Technical Skill Tags */}
                {member.tags && member.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {member.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[9px] font-mono uppercase text-slate-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Contribution Description */}
                <p className="font-sans text-xs text-slate-300 leading-relaxed font-light mb-6">
                  {member.contribution}
                </p>
              </div>

              {/* Footer Bar */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>SSWH CORE ENGINEERING</span>
                <span className="text-[#73B9EE] font-medium">VERIFIED CONTRIBUTOR</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
