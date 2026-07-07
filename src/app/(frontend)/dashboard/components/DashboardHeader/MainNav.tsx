import Link from 'next/link'
import { twMerge } from 'tailwind-merge'

type Route = {
  path: string
  label: string
  active: boolean
}

const MainNav = ({ routes }: { routes: Route[] }) => {
  return (
    <nav className="flex flex-col items-center gap-4 px-4 md:flex-row md:gap-8">
      {routes.map((route) => (
        <Link
          key={route.path}
          href={route.path}
          className={twMerge(
            'group relative inline-flex items-center justify-center py-1 text-sm font-medium transition-colors duration-300',
            route.active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {route.label}

          <span
            className={twMerge(
              'absolute -bottom-1 left-0 h-0.5 w-full origin-center scale-x-0 rounded-full bg-primary transition-transform duration-300 ease-out',
              route.active && 'scale-x-100',
              !route.active && 'group-hover:scale-x-100'
            )}
          />
        </Link>
      ))}
    </nav>
  )
}

export default MainNav
