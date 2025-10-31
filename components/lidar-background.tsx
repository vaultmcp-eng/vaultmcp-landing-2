"use client"

import { useEffect, useRef } from "react"

interface LidarDot {
  x: number
  y: number
  life: number
  maxLife: number
  opacity: number
  maxOpacity: number
  fadeInDuration: number
  fadeOutDuration: number
}

const colors = {
  default: "0, 217, 255", // Cyan
  healthcare: "0, 255, 204", // Cyan-green
  legal: "0, 102, 255", // Blue
  finance: "255, 0, 255", // Magenta
}

export function LidarBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const isMobile = window.innerWidth < 768
    const maxDots = isMobile ? 1500 : 4000
    const dots: LidarDot[] = []
    let lastTime = 0
    let animationId: number

    class Dot implements LidarDot {
      x: number
      y: number
      life: number
      maxLife: number
      opacity: number
      maxOpacity: number
      fadeInDuration: number
      fadeOutDuration: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.life = 0
        this.maxLife = 3 + Math.random() * 5 // 3-8 seconds
        this.opacity = 0
        this.maxOpacity = 0.05 + Math.random() * 0.25
        this.fadeInDuration = 1
        this.fadeOutDuration = 1.5
      }

      update(deltaTime: number): boolean {
        this.life += deltaTime

        // Fade in
        if (this.life < this.fadeInDuration) {
          this.opacity = (this.life / this.fadeInDuration) * this.maxOpacity
        }
        // Sustain
        else if (this.life < this.maxLife - this.fadeOutDuration) {
          this.opacity = this.maxOpacity
        }
        // Fade out
        else {
          const fadeProgress = (this.life - (this.maxLife - this.fadeOutDuration)) / this.fadeOutDuration
          this.opacity = this.maxOpacity * (1 - fadeProgress)
        }

        return this.life >= this.maxLife // Return true if dead
      }

      draw(color: string) {
        ctx.fillStyle = `rgba(${color}, ${this.opacity})`
        ctx.fillRect(Math.floor(this.x), Math.floor(this.y), 1, 1)
      }
    }

    // Get active section color
    const getActiveColor = (): string => {
      const sections = document.querySelectorAll("[data-industry]")
      const scrollPos = window.scrollY + window.innerHeight / 2

      for (const section of sections) {
        const element = section as HTMLElement
        const top = element.offsetTop
        const bottom = top + element.offsetHeight

        if (scrollPos >= top && scrollPos < bottom) {
          const industry = element.dataset.industry as keyof typeof colors
          return colors[industry] || colors.default
        }
      }
      return colors.default
    }

    // Initialize dots with staggered spawn
    for (let i = 0; i < maxDots; i++) {
      setTimeout(() => {
        dots.push(new Dot())
      }, Math.random() * 5000)
    }

    // Animation loop
    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000
      lastTime = currentTime

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const color = getActiveColor()

      // Update and draw dots
      for (let i = dots.length - 1; i >= 0; i--) {
        const isDead = dots[i].update(deltaTime)

        if (isDead) {
          dots.splice(i, 1)
          dots.push(new Dot()) // Spawn replacement
        } else {
          dots[i].draw(color)
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    // Cleanup
    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ background: "#000000" }} />
}
