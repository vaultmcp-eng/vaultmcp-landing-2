"use client"

import { useEffect, useRef } from "react"

export function TechBackground() {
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

    // Particle system for subtle floating effect
    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      opacity: number
      fadeDirection: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.3
        this.speedY = (Math.random() - 0.5) * 0.3
        this.opacity = Math.random() * 0.3 + 0.1
        this.fadeDirection = Math.random() > 0.5 ? 1 : -1
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        // Fade in and out
        this.opacity += this.fadeDirection * 0.001
        if (this.opacity >= 0.4 || this.opacity <= 0.05) {
          this.fadeDirection *= -1
        }

        // Wrap around edges
        if (this.x > canvas.width) this.x = 0
        if (this.x < 0) this.x = canvas.width
        if (this.y > canvas.height) this.y = 0
        if (this.y < 0) this.y = canvas.height
      }

      draw() {
        if (!ctx) return
        ctx.fillStyle = `rgba(100, 200, 255, ${this.opacity})`
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Create particles
    const particles: Particle[] = []
    const particleCount = Math.floor((canvas.width * canvas.height) / 15000)
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    // Grid lines for subtle tech aesthetic
    const drawGrid = () => {
      if (!ctx) return
      ctx.strokeStyle = "rgba(100, 200, 255, 0.03)"
      ctx.lineWidth = 1

      const gridSize = 100
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }
    }

    // Floating data streams (vertical lines)
    class DataStream {
      x: number
      y: number
      length: number
      speed: number
      opacity: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = -Math.random() * canvas.height
        this.length = Math.random() * 100 + 50
        this.speed = Math.random() * 0.5 + 0.2
        this.opacity = Math.random() * 0.15 + 0.05
      }

      update() {
        this.y += this.speed
        if (this.y > canvas.height + this.length) {
          this.y = -this.length
          this.x = Math.random() * canvas.width
        }
      }

      draw() {
        if (!ctx) return
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.length)
        gradient.addColorStop(0, `rgba(100, 200, 255, 0)`)
        gradient.addColorStop(0.5, `rgba(100, 200, 255, ${this.opacity})`)
        gradient.addColorStop(1, `rgba(100, 200, 255, 0)`)

        ctx.strokeStyle = gradient
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(this.x, this.y)
        ctx.lineTo(this.x, this.y + this.length)
        ctx.stroke()
      }
    }

    const dataStreams: DataStream[] = []
    const streamCount = Math.floor(canvas.width / 200)
    for (let i = 0; i < streamCount; i++) {
      dataStreams.push(new DataStream())
    }

    // Animation loop
    let animationFrameId: number
    const animate = () => {
      if (!ctx) return

      // Clear with slight trail effect for smoothness
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw grid (static)
      drawGrid()

      // Update and draw data streams
      dataStreams.forEach((stream) => {
        stream.update()
        stream.draw()
      })

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update()
        particle.draw()
      })

      // Draw connections between nearby particles
      ctx.strokeStyle = "rgba(100, 200, 255, 0.08)"
      ctx.lineWidth = 0.5
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
      style={{ opacity: 0.8 }}
    />
  )
}
