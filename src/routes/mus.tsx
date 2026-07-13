import { createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { NavBar } from '@/components/nav-bar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/mus')({
  component: MusPage,
})

const SUITS = ['oros', 'copas', 'espadas', 'bastos'] as const
const RANKS = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12] as const

// Mus point value: 3s and 2s ("reyes"/"manillas" doubles) rank near figures;
// simplified value table used only for Grande/Chica/Pares/Juego scoring below.
const MUS_VALUE: Record<number, number> = {
  1: 1,
  2: 1,
  3: 10,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  10: 10,
  11: 10,
  12: 10,
}

const RANK_LABEL: Record<number, string> = {
  1: 'As',
  2: 'Dos',
  3: 'Tres',
  4: 'Cuatro',
  5: 'Cinco',
  6: 'Seis',
  7: 'Siete',
  10: 'Sota',
  11: 'Caballo',
  12: 'Rey',
}

type Card = { suit: (typeof SUITS)[number]; rank: number }

function buildDeck(): Array<Card> {
  const deck: Array<Card> = []
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ suit, rank })
    }
  }
  return deck
}

function shuffle<T>(arr: Array<T>): Array<T> {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function dealHands() {
  const deck = shuffle(buildDeck())
  const players = ['Tú', 'Compañero', 'Rival 1', 'Rival 2']
  return players.map((name) => ({
    name,
    hand: deck.splice(0, 4).sort((a, b) => a.rank - b.rank),
  }))
}

function grandeValue(hand: Array<Card>) {
  return [...hand]
    .map((c) => MUS_VALUE[c.rank])
    .sort((a, b) => b - a)
    .join('')
}

function chicaValue(hand: Array<Card>) {
  return [...hand]
    .map((c) => MUS_VALUE[c.rank])
    .sort((a, b) => a - b)
    .join('')
}

function pares(hand: Array<Card>) {
  const counts = new Map<number, number>()
  for (const c of hand) {
    counts.set(MUS_VALUE[c.rank], (counts.get(MUS_VALUE[c.rank]) ?? 0) + 1)
  }
  const values = [...counts.values()]
  if (values.includes(4)) return 'Duples (cuatro iguales)'
  if (values.filter((v) => v >= 2).length === 2) return 'Duples (dos pares)'
  if (values.includes(3)) return 'Medias (trío)'
  if (values.includes(2)) return 'Par'
  return 'No hay pares'
}

function juegoValue(hand: Array<Card>) {
  const total = hand.reduce((sum, c) => sum + MUS_VALUE[c.rank], 0)
  return total
}

function juegoLabel(hand: Array<Card>) {
  const total = juegoValue(hand)
  if (total === 31) return `Juego: 31 (${total})`
  if (total === 32) return `Juego: 32 (${total})`
  if (total >= 31) return `Juego (${total})`
  return `Punto (${total})`
}

function MusPage() {
  const [round, setRound] = useState(() => dealHands())
  const [revealed, setRevealed] = useState(false)

  const summaries = useMemo(
    () =>
      round.map((p) => ({
        name: p.name,
        grande: grandeValue(p.hand),
        chica: chicaValue(p.hand),
        pares: pares(p.hand),
        juego: juegoLabel(p.hand),
      })),
    [round],
  )

  return (
    <div className="min-h-screen">
      <NavBar />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Mus</h1>
        <p className="text-gray-600 mb-8">
          A simplified simulation of a single Mus deal — four players, four
          cards each. Reveal the hands to compare Grande, Chica, Pares, and
          Juego like a real round.
        </p>

        <div className="flex gap-3 mb-8">
          <button
            onClick={() => {
              setRound(dealHands())
              setRevealed(false)
            }}
            className="px-4 py-2 rounded-md bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            Repartir (deal)
          </button>
          <button
            onClick={() => setRevealed((r) => !r)}
            className="px-4 py-2 rounded-md border border-gray-300 text-sm font-medium hover:bg-gray-100 transition-colors"
          >
            {revealed ? 'Ocultar manos' : 'Ver descubierto'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {round.map((p, i) => (
            <Card key={p.name}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  {p.name}
                  {i === 0 && <Badge variant="secondary">Tu mano</Badge>}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {(revealed || i === 0) ? (
                  <>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {p.hand.map((c, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center px-3 py-1.5 rounded-md border border-gray-300 text-sm bg-white"
                        >
                          {RANK_LABEL[c.rank]} de {c.suit}
                        </span>
                      ))}
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>Grande: {summaries[i].grande}</p>
                      <p>Chica: {summaries[i].chica}</p>
                      <p>Pares: {summaries[i].pares}</p>
                      <p>{summaries[i].juego}</p>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {p.hand.map((_, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1.5 rounded-md border border-gray-300 text-sm bg-gray-100 text-gray-400"
                      >
                        ??
                      </span>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
