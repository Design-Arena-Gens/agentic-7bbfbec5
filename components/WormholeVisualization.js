import { useEffect, useRef, useState } from 'react'

export default function WormholeVisualization({ animationSpeed, showForces, showSingularity }) {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
      canvas.style.width = rect.width + 'px'
      canvas.style.height = rect.height + 'px'
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const width = canvas.width / dpr
    const height = canvas.height / dpr
    const centerX = width / 2
    const centerY = height / 2

    // Particle system for matter flow
    const particles = []
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: Math.random() * 2 + 1,
        angle: Math.random() * Math.PI * 2,
        size: Math.random() * 2 + 1,
        progress: Math.random()
      })
    }

    const animate = () => {
      timeRef.current += 0.016 * animationSpeed
      const time = timeRef.current

      // Clear canvas
      ctx.fillStyle = 'rgba(10, 10, 26, 0.3)'
      ctx.fillRect(0, 0, width, height)

      // Draw space-time grid
      drawSpaceTimeGrid(ctx, width, height, time)

      // Draw black hole (left)
      const blackHoleX = width * 0.2
      drawBlackHole(ctx, blackHoleX, centerY, time)

      // Draw white hole (right)
      const whiteHoleX = width * 0.8
      drawWhiteHole(ctx, whiteHoleX, centerY, time)

      // Draw wormhole throat
      drawWormholeThroat(ctx, blackHoleX, whiteHoleX, centerY, time)

      // Draw singularity region (V=0 point)
      if (showSingularity) {
        drawSingularityRegion(ctx, centerX, centerY, time)
      }

      // Draw force vectors
      if (showForces) {
        drawForceVectors(ctx, blackHoleX, whiteHoleX, centerY, centerX, time)
      }

      // Animate particles (matter flow)
      animateParticles(ctx, particles, blackHoleX, whiteHoleX, centerY, centerX, time)

      // Draw labels and equations
      drawLabels(ctx, blackHoleX, whiteHoleX, centerY, centerX)

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [animationSpeed, showForces, showSingularity])

  const drawSpaceTimeGrid = (ctx, width, height, time) => {
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.1)'
    ctx.lineWidth = 1

    const gridSize = 40
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath()
      for (let y = 0; y < height; y += 5) {
        const distToCenter = Math.sqrt(Math.pow(x - width / 2, 2) + Math.pow(y - height / 2, 2))
        const warp = Math.sin(distToCenter * 0.02 - time) * 3
        ctx.lineTo(x + warp, y)
      }
      ctx.stroke()
    }
  }

  const drawBlackHole = (ctx, x, y, time) => {
    // Event horizon
    const radius = 60
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, 'rgba(0, 0, 0, 1)')
    gradient.addColorStop(0.6, 'rgba(123, 47, 247, 0.8)')
    gradient.addColorStop(1, 'rgba(123, 47, 247, 0)')

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()

    // Accretion disk
    ctx.strokeStyle = 'rgba(255, 100, 0, 0.6)'
    ctx.lineWidth = 3
    for (let i = 0; i < 3; i++) {
      const diskRadius = radius + 20 + i * 15
      ctx.beginPath()
      for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
        const r = diskRadius + Math.sin(angle * 3 + time * 2 + i) * 5
        const px = x + Math.cos(angle) * r
        const py = y + Math.sin(angle) * r * 0.3
        if (angle === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.closePath()
      ctx.stroke()
    }

    // Core singularity indicator
    ctx.fillStyle = '#000'
    ctx.beginPath()
    ctx.arc(x, y, 10, 0, Math.PI * 2)
    ctx.fill()
  }

  const drawWhiteHole = (ctx, x, y, time) => {
    // Event horizon (inverted)
    const radius = 60
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
    gradient.addColorStop(0.6, 'rgba(0, 212, 255, 0.8)')
    gradient.addColorStop(1, 'rgba(0, 212, 255, 0)')

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()

    // Ejection disk
    ctx.strokeStyle = 'rgba(0, 255, 200, 0.6)'
    ctx.lineWidth = 3
    for (let i = 0; i < 3; i++) {
      const diskRadius = radius + 20 + i * 15
      ctx.beginPath()
      for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
        const r = diskRadius + Math.sin(angle * 3 - time * 2 + i) * 5
        const px = x + Math.cos(angle) * r
        const py = y + Math.sin(angle) * r * 0.3
        if (angle === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.closePath()
      ctx.stroke()
    }

    // Core anti-singularity indicator
    ctx.fillStyle = '#fff'
    ctx.beginPath()
    ctx.arc(x, y, 10, 0, Math.PI * 2)
    ctx.fill()
  }

  const drawWormholeThroat = (ctx, x1, x2, y, time) => {
    const throatHeight = 100

    // Upper throat
    ctx.strokeStyle = 'rgba(123, 47, 247, 0.6)'
    ctx.lineWidth = 2
    ctx.beginPath()
    for (let i = 0; i <= 100; i++) {
      const t = i / 100
      const x = x1 + (x2 - x1) * t
      const curve = Math.sin(t * Math.PI) * throatHeight / 2
      const wave = Math.sin(t * Math.PI * 4 + time * 3) * 5
      ctx.lineTo(x, y - curve + wave)
    }
    ctx.stroke()

    // Lower throat
    ctx.beginPath()
    for (let i = 0; i <= 100; i++) {
      const t = i / 100
      const x = x1 + (x2 - x1) * t
      const curve = Math.sin(t * Math.PI) * throatHeight / 2
      const wave = Math.sin(t * Math.PI * 4 + time * 3) * 5
      ctx.lineTo(x, y + curve - wave)
    }
    ctx.stroke()

    // Fill throat
    const gradient = ctx.createLinearGradient(x1, y, x2, y)
    gradient.addColorStop(0, 'rgba(123, 47, 247, 0.2)')
    gradient.addColorStop(0.5, 'rgba(0, 212, 255, 0.2)')
    gradient.addColorStop(1, 'rgba(123, 47, 247, 0.2)')

    ctx.fillStyle = gradient
    ctx.beginPath()
    for (let i = 0; i <= 100; i++) {
      const t = i / 100
      const x = x1 + (x2 - x1) * t
      const curve = Math.sin(t * Math.PI) * throatHeight / 2
      const wave = Math.sin(t * Math.PI * 4 + time * 3) * 5
      if (i === 0) ctx.moveTo(x, y - curve + wave)
      else ctx.lineTo(x, y - curve + wave)
    }
    for (let i = 100; i >= 0; i--) {
      const t = i / 100
      const x = x1 + (x2 - x1) * t
      const curve = Math.sin(t * Math.PI) * throatHeight / 2
      const wave = Math.sin(t * Math.PI * 4 + time * 3) * 5
      ctx.lineTo(x, y + curve - wave)
    }
    ctx.closePath()
    ctx.fill()
  }

  const drawSingularityRegion = (ctx, x, y, time) => {
    // V=0 point - where forces meet
    ctx.save()
    ctx.translate(x, y)

    // Pulsating core
    const pulse = Math.sin(time * 4) * 0.3 + 0.7

    // Infinite inward stretch (visual representation)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + time * 0.5
      const length = 40

      ctx.strokeStyle = `rgba(255, 0, 110, ${0.8 - i * 0.1})`
      ctx.lineWidth = 3 - i * 0.3
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(Math.cos(angle) * length * pulse, Math.sin(angle) * length * pulse)
      ctx.stroke()
    }

    // Infinite outward push (opposite direction)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 - time * 0.5
      const length = 40

      ctx.strokeStyle = `rgba(0, 255, 110, ${0.8 - i * 0.1})`
      ctx.lineWidth = 3 - i * 0.3
      ctx.beginPath()
      ctx.moveTo(Math.cos(angle) * length * pulse, Math.sin(angle) * length * pulse)
      ctx.lineTo(Math.cos(angle) * length * 2, Math.sin(angle) * length * 2)
      ctx.stroke()
    }

    // Central V=0 point
    ctx.fillStyle = 'rgba(255, 255, 255, ' + pulse + ')'
    ctx.beginPath()
    ctx.arc(0, 0, 5 * pulse, 0, Math.PI * 2)
    ctx.fill()

    ctx.restore()

    // Label
    ctx.fillStyle = '#fff'
    ctx.font = '14px monospace'
    ctx.textAlign = 'center'
    ctx.fillText('V=0 Singularity', x, y - 60)
    ctx.font = '11px monospace'
    ctx.fillStyle = '#aaa'
    ctx.fillText('(Infinite density, no volume)', x, y - 45)
  }

  const drawForceVectors = (ctx, bhX, whX, y, centerX, time) => {
    // Black hole gravity (FG) - inward
    ctx.strokeStyle = 'rgba(255, 0, 110, 0.8)'
    ctx.lineWidth = 3
    ctx.setLineDash([5, 5])

    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2 + time
      const startX = bhX + Math.cos(angle) * 80
      const startY = y + Math.sin(angle) * 80

      ctx.beginPath()
      ctx.moveTo(startX, startY)
      ctx.lineTo(bhX + Math.cos(angle) * 30, y + Math.sin(angle) * 30)
      ctx.stroke()

      // Arrow head
      drawArrowHead(ctx, startX, startY, bhX, y)
    }

    // White hole anti-gravity (FAG) - outward
    ctx.strokeStyle = 'rgba(0, 255, 110, 0.8)'

    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2 - time
      const endX = whX + Math.cos(angle) * 80
      const endY = y + Math.sin(angle) * 80

      ctx.beginPath()
      ctx.moveTo(whX + Math.cos(angle) * 30, y + Math.sin(angle) * 30)
      ctx.lineTo(endX, endY)
      ctx.stroke()

      // Arrow head
      drawArrowHead(ctx, whX + Math.cos(angle) * 30, y + Math.sin(angle) * 30, endX, endY)
    }

    ctx.setLineDash([])

    // Force labels
    ctx.fillStyle = '#ff006e'
    ctx.font = 'bold 13px monospace'
    ctx.textAlign = 'center'
    ctx.fillText('FG (Gravity)', bhX, y - 110)

    ctx.fillStyle = '#00ff6e'
    ctx.fillText('FAG (Anti-gravity)', whX, y - 110)

    ctx.fillStyle = '#ffaa00'
    ctx.font = '12px monospace'
    ctx.fillText('FG + FAG = 0', centerX, y + 130)
  }

  const drawArrowHead = (ctx, fromX, fromY, toX, toY) => {
    const angle = Math.atan2(toY - fromY, toX - fromX)
    const headLength = 10

    ctx.beginPath()
    ctx.moveTo(toX, toY)
    ctx.lineTo(
      toX - headLength * Math.cos(angle - Math.PI / 6),
      toY - headLength * Math.sin(angle - Math.PI / 6)
    )
    ctx.moveTo(toX, toY)
    ctx.lineTo(
      toX - headLength * Math.cos(angle + Math.PI / 6),
      toY - headLength * Math.sin(angle + Math.PI / 6)
    )
    ctx.stroke()
  }

  const animateParticles = (ctx, particles, bhX, whX, y, centerX, time) => {
    particles.forEach(particle => {
      particle.progress += 0.005 * animationSpeed

      if (particle.progress > 1) {
        particle.progress = 0
        particle.y = y + (Math.random() - 0.5) * 100
      }

      // Path through wormhole
      const t = particle.progress
      let x, py

      if (t < 0.33) {
        // Approaching black hole
        const localT = t / 0.33
        x = bhX - 150 + localT * 150
        py = particle.y
      } else if (t < 0.67) {
        // Through wormhole
        const localT = (t - 0.33) / 0.34
        x = bhX + (whX - bhX) * localT
        const curve = Math.sin(localT * Math.PI) * 50
        py = y + curve + Math.sin(localT * Math.PI * 4 + time * 3) * 5
      } else {
        // Ejected from white hole
        const localT = (t - 0.67) / 0.33
        x = whX + localT * 150
        py = particle.y
      }

      // Draw particle
      const alpha = Math.sin(t * Math.PI) * 0.8 + 0.2
      ctx.fillStyle = `rgba(0, 212, 255, ${alpha})`
      ctx.beginPath()
      ctx.arc(x, py, particle.size, 0, Math.PI * 2)
      ctx.fill()

      // Trail
      ctx.strokeStyle = `rgba(0, 212, 255, ${alpha * 0.3})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x, py)
      ctx.lineTo(x - 10, py)
      ctx.stroke()
    })
  }

  const drawLabels = (ctx, bhX, whX, y, centerX) => {
    ctx.font = 'bold 16px monospace'
    ctx.textAlign = 'center'

    ctx.fillStyle = '#7b2ff7'
    ctx.fillText('BLACK HOLE', bhX, y + 150)

    ctx.fillStyle = '#00d4ff'
    ctx.fillText('WHITE HOLE', whX, y + 150)

    ctx.fillStyle = '#ff006e'
    ctx.fillText('EINSTEIN-ROSEN BRIDGE', centerX, y - 130)
    ctx.font = '12px monospace'
    ctx.fillStyle = '#aaa'
    ctx.fillText('(Wormhole)', centerX, y - 115)
  }

  return (
    <div className="canvas-container">
      <canvas ref={canvasRef} />
      <style jsx>{`
        .canvas-container {
          width: 100%;
          height: 600px;
          border-radius: 15px;
          overflow: hidden;
          background: #0a0a1a;
        }

        canvas {
          display: block;
          width: 100%;
          height: 100%;
        }
      `}</style>
    </div>
  )
}
