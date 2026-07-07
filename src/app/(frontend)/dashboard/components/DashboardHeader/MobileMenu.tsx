import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import React from 'react'
interface MobileMenuProps {
  title?: string
  trigger: React.ReactNode
  isOpen: boolean
  toggleMenu: () => void
  children: React.ReactNode
}
const MobileMenu = ({
  title = 'Lecture Scheduler',
  trigger,
  toggleMenu,
  isOpen,
  children,
}: MobileMenuProps) => {
  return (
    <Sheet onOpenChange={toggleMenu} open={isOpen}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>Lecture on Time with no conflict</SheetDescription>
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  )
}
export default MobileMenu
