import { createFileRoute, Link } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { NavBar } from '@/components/nav-bar'
import { Spade, Atom, Sparkles } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Hub,
})

const sections = [
  {
    to: '/mus' as const,
    icon: Spade,
    title: 'Mus',
    description:
      'A simplified simulation of the Spanish card game Mus — deal hands, read the signals, and play out a round.',
  },
  {
    to: '/physics' as const,
    icon: Atom,
    title: 'Physics',
    description:
      'A pocket reference of the physics ideas I keep coming back to: mechanics, energy, waves, and a bit of relativity.',
  },
  {
    to: '/visuals' as const,
    icon: Sparkles,
    title: 'Animation & Music',
    description:
      'A little canvas playground for drawing, generative animation, and tones — visuals and sound in one place.',
  },
]

function Hub() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Things I like
        </h1>
        <p className="text-gray-600 mb-12 max-w-xl">
          A small hub for the corners of the internet I've built for myself —
          a card game, some physics notes, and a place to draw and make noise.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {sections.map(({ to, icon: Icon, title, description }) => (
            <Link key={to} to={to} className="block h-full">
              <Card className="h-full cursor-pointer transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gray-900 text-white">
                    <Icon size={20} />
                  </div>
                  <CardTitle className="text-xl">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4 text-sm text-gray-500">
          <Link to="/blog" className="hover:text-gray-900 transition-colors">
            Read the blog →
          </Link>
          <Link
            to="/projects"
            className="hover:text-gray-900 transition-colors"
          >
            See other projects →
          </Link>
        </div>
      </div>
    </div>
  )
}
