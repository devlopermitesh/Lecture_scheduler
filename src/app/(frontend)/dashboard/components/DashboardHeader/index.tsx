'use client'
import { signOut, useSession } from 'next-auth/react'
import Logo from '../../../components/Header/Logo'
import MainNav from './MainNav'
import { UserProfile } from './userProfile'
import MobileMenu from './MobileMenu'
import { useState } from 'react'
import HamburgerMenu from '@/components/ui/Hamburger'
import { usePathname } from 'next/navigation'
const DashboardHeader = () => {
  const pathname = usePathname()
  const user = useSession()
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }
  const routes = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      active: pathname.startsWith('/dashboard'),
    },

    {
      path: '/dashboard/instructor',
      label: 'Instructor',
      active: pathname.startsWith('/dashboard/instructor'),
    },

    {
      path: '/dashboard/course',
      label: 'Course',
      active: pathname.startsWith('/dashboard/course'),
    },
    {
      path: '/dashboard/lecture',
      label: 'Lecture',
      active: pathname.startsWith('/dashboard/lecture'),
    },
  ]
  return (
    <nav className="flex w-full flex-row justify-between items-center h-16 px-2 md:px-8 bg-white">
      {/* LogoText */}
      <div className="flex   gap-2 items-center ">
        <Logo src={'/favicon.png'} height={40} width={40} className="size-9  inline" />
        <span className="text-center text-2xl font-bold  text-brand-primary my-auto">
          Lecture Scheduler
        </span>
      </div>
      <div className="hidden md:flex flex-1 flex-row justify-between items-center  h-full">
        <MainNav routes={routes} />
        <UserProfile
          user={user.data?.user}
          onLogout={async () => await signOut({ callbackUrl: '/' })}
        />
      </div>
      {/* MobileMenu */}

      <MobileMenu
        isOpen={isOpen}
        toggleMenu={toggleMenu}
        trigger={
          <HamburgerMenu className="flex md:hidden" isOpen={isOpen} toggleMenu={toggleMenu} />
        }
      >
        <MainNav routes={routes} />
      </MobileMenu>
    </nav>
  )
}
export default DashboardHeader
