"use client"

import { useEffect, useRef } from "react"
import createGlobe from "cobe"

interface GlobeProps {
  className?: string
  speed?: number
}

export function Globe({ className = "", speed = 0.005 }: GlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const canvas = document.createElement("canvas")
    canvas.style.width = "100%"
    canvas.style.height = "100%"
    canvas.style.aspectRatio = "1"
    canvas.style.opacity = "0"
    canvas.style.transition = "opacity 1s"
    canvas.style.contain = "layout paint size"
    container.appendChild(canvas)

    let phi = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = container.offsetWidth

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: width * dpr,
      height: width * dpr,
      phi: 0,
      theta: 0.15,
      dark: 1,
      diffuse: 0.4,
      mapSamples: 40000,
      mapBrightness: 6,
      baseColor: [0.05, 0.05, 0.05],
      markerColor: [0.8, 0.8, 0.8],
      glowColor: [0.1, 0.1, 0.1],
      markers: [],
      onRender: (state: Record<string, any>) => {
        phi += speed
        state.phi = phi
        state.theta = 0.15
        state.width = container.offsetWidth * dpr
        state.height = container.offsetWidth * dpr
      },
    } as any)

    canvas.style.opacity = "1"

    return () => {
      globe.destroy()
      if (canvas.parentNode === container) {
        container.removeChild(canvas)
      }
    }
  }, [speed])

  return (
    <div
      ref={containerRef}
      className={`w-full h-full aspect-square ${className}`}
    />
  )
}
