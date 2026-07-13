import { Link } from '@tanstack/react-router'

const links = [
  { to: '/', label: 'Hub' },
  { to: '/mus', label: 'Mus' },
  { to: '/physics', label: 'Physics' },
  { to: '/visuals', label: 'Visuals' },
  { to: '/blog', label: 'Blog' },
  { to: '/projects', label: 'Projects' },
]

export function NavBar() {
  return (
    <nav className="border-b border-gray-200 bg-white/80 backdrop-blur sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center gap-1">
        <Link
          to="/"
          className="font-semibold text-gray-900 mr-4 tracking-tight"
        >
          the hub
        </Link>
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            activeOptions={{ exact: link.to === '/' }}
            className="px-3 py-1.5 rounded-md text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            activeProps={{ className: 'text-gray-900 bg-gray-100 font-medium' }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
