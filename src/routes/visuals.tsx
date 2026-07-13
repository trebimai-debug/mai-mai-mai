import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { NavBar } from '@/components/nav-bar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const Route = createFileRoute('/visuals')({
  component: VisualsPage,
})

const NOTES = [
  { name: 'C', freq: 261.63 },
  { name: 'D', freq: 293.66 },
  { name: 'E', freq: 329.63 },
  { name: 'F', freq: 349.23 },
  { name: 'G', freq: 392.0 },
  { name: 'A', freq: 440.0 },
  { name: 'B', freq: 493.88 },
]

function DrawCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawing = useRef(false)

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  const clear = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={640}
        height={360}
        className="w-full rounded-md border border-gray-300 bg-white touch-none cursor-crosshair"
        onPointerDown={(e) => {
          drawing.current = true
          const ctx = canvasRef.current?.getContext('2d')
          const { x, y } = getPos(e)
          if (ctx) {
            ctx.beginPath()
            ctx.moveTo(x, y)
          }
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return
          const ctx = canvasRef.current?.getContext('2d')
          const { x, y } = getPos(e)
          if (ctx) {
            ctx.lineWidth = 2
            ctx.lineCap = 'round'
            ctx.strokeStyle = '#111827'
            ctx.lineTo(x, y)
            ctx.stroke()
          }
        }}
        onPointerUp={() => (drawing.current = false)}
        onPointerLeave={() => (drawing.current = false)}
      />
      <button
        onClick={clear}
        className="mt-3 px-4 py-2 rounded-md border border-gray-300 text-sm font-medium hover:bg-gray-100 transition-colors"
      >
        Clear
      </button>
    </div>
  )
}

function GenerativeAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      hue: Math.random() * 360,
    }))

    let frame: number

    const tick = () => {
      ctx.fillStyle = 'rgba(255,255,255,0.15)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        p.hue = (p.hue + 0.3) % 360

        ctx.beginPath()
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2)
        ctx.fillStyle = `hsl(${p.hue}, 70%, 55%)`
        ctx.fill()
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      width={640}
      height={360}
      className="w-full rounded-md border border-gray-300 bg-white"
    />
  )
}

function TonePlayer() {
  const audioCtxRef = useRef<AudioContext | null>(null)

  const playNote = (freq: number) => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext()
    }
    const ctx = audioCtxRef.current
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.2, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.8)
  }

  return (
    <div className="flex flex-wrap gap-2">
      {NOTES.map((note) => (
        <button
          key={note.name}
          onClick={() => playNote(note.freq)}
          className="w-12 h-12 rounded-md bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors"
        >
          {note.name}
        </button>
      ))}
    </div>
  )
}

function VisualsPage() {
  const [tab, setTab] = useState<'draw' | 'animate' | 'music'>('draw')

  return (
    <div className="min-h-screen">
      <NavBar />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Animation, Drawing & Music
        </h1>
        <p className="text-gray-600 mb-8">
          A small playground: sketch with your pointer, watch a generative
          particle animation, or play a few notes.
        </p>

        <div className="flex gap-2 mb-6">
          {(
            [
              { key: 'draw', label: 'Draw' },
              { key: 'animate', label: 'Animate' },
              { key: 'music', label: 'Music' },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                tab === t.key
                  ? 'bg-gray-900 text-white'
                  : 'border border-gray-300 hover:bg-gray-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg capitalize">{tab}</CardTitle>
          </CardHeader>
          <CardContent>
            {tab === 'draw' && <DrawCanvas />}
            {tab === 'animate' && <GenerativeAnimation />}
            {tab === 'music' && <TonePlayer />}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
