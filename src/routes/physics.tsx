import { createFileRoute } from '@tanstack/react-router'
import { NavBar } from '@/components/nav-bar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const Route = createFileRoute('/physics')({
  component: PhysicsPage,
})

const topics = [
  {
    title: 'Kinematics',
    items: [
      { name: 'Velocity', formula: 'v = Δx / Δt' },
      { name: 'Acceleration', formula: 'a = Δv / Δt' },
      { name: 'Position (constant a)', formula: 'x = x₀ + v₀t + ½at²' },
      { name: 'Velocity (constant a)', formula: 'v² = v₀² + 2aΔx' },
    ],
  },
  {
    title: 'Dynamics',
    items: [
      { name: "Newton's second law", formula: 'F = ma' },
      { name: 'Weight', formula: 'W = mg' },
      { name: 'Friction', formula: 'f = μN' },
      { name: 'Momentum', formula: 'p = mv' },
    ],
  },
  {
    title: 'Energy & Work',
    items: [
      { name: 'Kinetic energy', formula: 'KE = ½mv²' },
      { name: 'Gravitational PE', formula: 'PE = mgh' },
      { name: 'Work', formula: 'W = Fd·cosθ' },
      { name: 'Power', formula: 'P = W / t' },
    ],
  },
  {
    title: 'Waves & Sound',
    items: [
      { name: 'Wave speed', formula: 'v = fλ' },
      { name: 'Period', formula: 'T = 1 / f' },
      { name: 'Doppler shift (approx.)', formula: "f' = f (v ± v₀)/(v ∓ vs)" },
    ],
  },
  {
    title: 'Electromagnetism',
    items: [
      { name: "Coulomb's law", formula: 'F = k q₁q₂ / r²' },
      { name: "Ohm's law", formula: 'V = IR' },
      { name: 'Power (electrical)', formula: 'P = IV' },
    ],
  },
  {
    title: 'Relativity',
    items: [
      { name: 'Mass–energy equivalence', formula: 'E = mc²' },
      { name: 'Time dilation', formula: 't = t₀ / √(1 − v²/c²)' },
    ],
  },
]

function PhysicsPage() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Physics</h1>
        <p className="text-gray-600 mb-8">
          A pocket reference of formulas and ideas across mechanics,
          electromagnetism, waves, and relativity.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((topic) => (
            <Card key={topic.title}>
              <CardHeader>
                <CardTitle className="text-lg">{topic.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {topic.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-gray-600">{item.name}</span>
                      <code className="font-mono text-gray-900 bg-gray-100 px-2 py-0.5 rounded">
                        {item.formula}
                      </code>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
