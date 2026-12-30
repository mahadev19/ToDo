import { useEffect, useRef } from 'react'

const STAR_LIFE = 700 // milliseconds
const STAR_SPACING = 22 // pixels the mouse travels between stars
const TEXT_FIELDS = 'input:not([type="checkbox"]), select'
// The circle hides here, so it doesn't cover an icon's hover animation.
const ICONS = '.icon, button[aria-label]'

function createStar(x, y) {
  return {
    x,
    y,
    driftX: (Math.random() - 0.5) * 40,
    driftY: 15 + Math.random() * 30,
    size: 4 + Math.random() * 5,
    angle: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 4,
    born: performance.now(),
  }
}

function drawStar(context, star, age) {
  const seconds = age / 1000
  const remaining = 1 - age / STAR_LIFE

  context.save()
  context.globalAlpha = remaining
  context.translate(
    star.x + star.driftX * seconds,
    star.y + star.driftY * seconds,
  )
  context.rotate(star.angle + star.spin * seconds)
  context.beginPath()
  for (let point = 0; point < 10; point++) {
    const radius = star.size * remaining * (point % 2 ? 0.45 : 1)
    const angle = (point * Math.PI) / 5
    context.lineTo(Math.sin(angle) * radius, -Math.cos(angle) * radius)
  }
  context.closePath()
  context.fill()
  context.stroke()
  context.restore()
}

// Replaces the mouse pointer with a small circle that leaves a trail of stars.
function CursorEffect() {
  const circleRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const allowed = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    if (!allowed.matches) return

    const root = document.documentElement
    const circle = circleRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    let stars = []
    let lastStar = null
    let frame = null

    function resize() {
      const scale = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * scale
      canvas.height = window.innerHeight * scale
      context.scale(scale, scale)
      context.fillStyle = '#ffc629'
      context.strokeStyle = '#171717'
      context.lineWidth = 0.75
    }

    // Runs only while there are stars to draw.
    function draw() {
      const now = performance.now()
      stars = stars.filter((star) => now - star.born < STAR_LIFE)
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)
      stars.forEach((star) => drawStar(context, star, now - star.born))
      frame = stars.length > 0 ? requestAnimationFrame(draw) : null
    }

    function handleMove(event) {
      if (event.pointerType !== 'mouse') return
      const { clientX: x, clientY: y, target } = event
      const overText = target.closest?.(TEXT_FIELDS)
      const overControl = target.closest?.('a, button, input')
      const overIcon = target.closest?.(ICONS)

      root.classList.add('custom-cursor')
      circle.style.opacity = overText || overIcon ? 0 : 1
      circle.style.translate = `${x}px ${y}px`
      circle.style.scale = overControl ? 1.6 : 1

      if (overText) return
      lastStar ??= { x, y }
      if (Math.hypot(x - lastStar.x, y - lastStar.y) < STAR_SPACING) return
      lastStar = { x, y }
      stars.push(createStar(x, y))
      frame ??= requestAnimationFrame(draw)
    }

    function handleLeave() {
      circle.style.opacity = 0
      lastStar = null
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handleMove)
    root.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handleMove)
      root.removeEventListener('mouseleave', handleLeave)
      root.classList.remove('custom-cursor')
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      <canvas ref={canvasRef} className="size-full" />
      <div
        ref={circleRef}
        className="absolute -top-1.5 -left-1.5 size-3 rounded-full border-2 border-black bg-marigold opacity-0 transition-[scale] duration-150"
      />
    </div>
  )
}

export default CursorEffect
