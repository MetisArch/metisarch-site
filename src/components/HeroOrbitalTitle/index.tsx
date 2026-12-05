import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LuBookOpenCheck, LuCompass, LuLayers, LuShieldCheck } from 'react-icons/lu'
import {
  MobilePill,
  MobilePillsRow,
  OrbitalCenter,
  OrbitalHeading,
  OrbitalNodePill,
  OrbitalSvg,
  OrbitalWrap,
} from './styles'

interface OrbitalItem {
  label: string
}

interface GridGeometry {
  width: number
  height: number
  shiftX: number
  shiftY: number
}

const GRID_STEP = 56

const NODE_ICONS = [
  <LuBookOpenCheck key="source" size={13} />,
  <LuLayers key="tools" size={13} />,
  <LuShieldCheck key="review" size={13} />,
  <LuCompass key="metis" size={13} />,
]

function snapToGrid(value: number, shift: number): number {
  return Math.round((value - shift) / GRID_STEP) * GRID_STEP + shift
}

export const HeroOrbitalTitle: React.FC = () => {
  const { t } = useTranslation()
  const items = t('hero.orbital', { returnObjects: true }) as OrbitalItem[]
  const safeItems = Array.isArray(items) ? items : []

  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [geom, setGeom] = useState<GridGeometry>({ width: 1120, height: 392, shiftX: 0.5, shiftY: 0.5 })
  const [orbPos, setOrbPos] = useState({ x: 560, y: 0 })

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    const measure = () => {
      const wrapRect = wrap.getBoundingClientRect()
      const sectionRect = wrap.closest('section')?.getBoundingClientRect()
      if (!wrapRect.width || !wrapRect.height) return

      const offsetX = sectionRect ? wrapRect.left - sectionRect.left : 0
      const offsetY = sectionRect ? wrapRect.top - sectionRect.top : 0
      const modX = ((offsetX % GRID_STEP) + GRID_STEP) % GRID_STEP
      const modY = ((offsetY % GRID_STEP) + GRID_STEP) % GRID_STEP

      setGeom({
        width: wrapRect.width,
        height: wrapRect.height,
        shiftX: (modX === 0 ? 0 : GRID_STEP - modX) + 0.5,
        shiftY: (modY === 0 ? 0 : GRID_STEP - modY) + 0.5,
      })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(wrap)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { pathD, segments, totalLength, nodeCoords } = useMemo(() => {
    const { width, height, shiftX, shiftY } = geom

    const xOuterL = snapToGrid(GRID_STEP * 0.5, shiftX)
    const xStepL = snapToGrid(GRID_STEP * 2.5, shiftX)
    const xStepR = snapToGrid(width - GRID_STEP * 2.5, shiftX)
    const xOuterR = snapToGrid(width - GRID_STEP * 0.5, shiftX)

    const yOuterT = snapToGrid(GRID_STEP * 0.25, shiftY)
    const yStepT = snapToGrid(GRID_STEP * 1.25, shiftY)
    const yStepB = snapToGrid(height - GRID_STEP * 1.25, shiftY)
    const yOuterB = snapToGrid(height - GRID_STEP * 0.25, shiftY)

    const vertices: [number, number][] = [
      [xStepL, yOuterT],
      [xStepR, yOuterT],
      [xStepR, yStepT],
      [xOuterR, yStepT],
      [xOuterR, yStepB],
      [xStepR, yStepB],
      [xStepR, yOuterB],
      [xStepL, yOuterB],
      [xStepL, yStepB],
      [xOuterL, yStepB],
      [xOuterL, yStepT],
      [xStepL, yStepT],
    ]

    const segs: { x1: number; y1: number; x2: number; y2: number; len: number; acc: number }[] = []
    let acc = 0
    for (let i = 0; i < vertices.length; i += 1) {
      const [x1, y1] = vertices[i]!
      const [x2, y2] = vertices[(i + 1) % vertices.length]!
      const len = Math.hypot(x2 - x1, y2 - y1)
      segs.push({ x1, y1, x2, y2, len, acc })
      acc += len
    }

    const d = vertices.map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ') + ' Z'
    const coords = [
      { x: (xStepL + xStepR) / 2, y: yOuterT },
      { x: xOuterR, y: (yStepT + yStepB) / 2 },
      { x: (xStepL + xStepR) / 2, y: yOuterB },
      { x: xOuterL, y: (yStepT + yStepB) / 2 },
    ]

    return { pathD: d, segments: segs, totalLength: acc, nodeCoords: coords }
  }, [geom])

  useEffect(() => {
    if (totalLength <= 0 || segments.length === 0) return
    let rafId = 0
    const start = performance.now()
    const speedPxPerMs = totalLength / 13000

    const tick = (now: number) => {
      const s = ((now - start) * speedPxPerMs) % totalLength
      for (const seg of segments) {
        if (s <= seg.acc + seg.len) {
          const ratio = seg.len > 0 ? (s - seg.acc) / seg.len : 0
          setOrbPos({
            x: seg.x1 + (seg.x2 - seg.x1) * ratio,
            y: seg.y1 + (seg.y2 - seg.y1) * ratio,
          })
          break
        }
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [segments, totalLength])

  const intensities = nodeCoords.map((coord) => {
    const d = Math.hypot(orbPos.x - coord.x, orbPos.y - coord.y)
    const t = Math.max(0, Math.min(1, 1 - d / 260))
    return t * t * (3 - 2 * t)
  })

  return (
    <OrbitalWrap ref={wrapRef}>
      <OrbitalSvg viewBox={`0 0 ${geom.width} ${geom.height}`} aria-hidden="true">
        <defs>
          <radialGradient id="metis-track-spotlight" gradientUnits="userSpaceOnUse" cx={orbPos.x} cy={orbPos.y} r="250">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="20%" stopColor="#d6bbfb" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#7f56d9" stopOpacity="0.58" />
            <stop offset="85%" stopColor="#7f56d9" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#7f56d9" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="metis-ambient-light" gradientUnits="userSpaceOnUse" cx={orbPos.x} cy={orbPos.y} r="190">
            <stop offset="0%" stopColor="#b692f6" stopOpacity="0.34" />
            <stop offset="48%" stopColor="#7f56d9" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#7f56d9" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="metis-orb-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="38%" stopColor="#d6bbfb" stopOpacity="0.95" />
            <stop offset="72%" stopColor="#7f56d9" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#7f56d9" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={orbPos.x} cy={orbPos.y} r="190" fill="url(#metis-ambient-light)" />
        <path d={pathD} fill="none" stroke="rgba(130, 140, 158, 0.14)" strokeWidth="1.2" />
        <path d={pathD} fill="none" stroke="url(#metis-track-spotlight)" strokeWidth="2.4" />
        <circle cx={orbPos.x} cy={orbPos.y} r="16" fill="url(#metis-orb-core)" />
        <circle cx={orbPos.x} cy={orbPos.y} r="4.2" fill="#ffffff" />
      </OrbitalSvg>

      {safeItems.slice(0, 4).map((item, idx) => {
        const coord = nodeCoords[idx]
        if (!coord) return null
        return (
          <OrbitalNodePill
            key={item.label}
            $intensity={intensities[idx] ?? 0}
            style={{ left: `${coord.x}px`, top: `${coord.y}px` }}
          >
            {NODE_ICONS[idx % NODE_ICONS.length]}
            <span>{item.label}</span>
          </OrbitalNodePill>
        )
      })}

      <OrbitalCenter>
        <OrbitalHeading>{t('hero.title')}</OrbitalHeading>

        <MobilePillsRow>
          {safeItems.slice(0, 4).map((item, idx) => (
            <MobilePill key={item.label}>
              {NODE_ICONS[idx % NODE_ICONS.length]}
              <span>{item.label}</span>
            </MobilePill>
          ))}
        </MobilePillsRow>
      </OrbitalCenter>
    </OrbitalWrap>
  )
}
