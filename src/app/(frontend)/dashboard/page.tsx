'use client'

import Heading from '@/components/ui/Heading'
import { formatDate } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import OverViewList from './components/OverViewList'
const Data = [
  {
    title: 'total courses',
    count: 120,
    icon: '',
  },
]
const Dashboard = () => {
  const session = useSession()
  if (session.status === 'unauthenticated') {
    return redirect('/login')
  }
  return (
    <section className="flex flex-col">
      <div className="mx-auto w-full max-w-7xl">
        <Heading
          title="Dashboard Overview"
          description={`Welcome back, ${session.data?.user.name} Here's what's happening at the academy today.`}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="w-fit flex items-center gap-3 rounded-xl border p-2 text-sm text-muted-foreground sm:p-4 sm:text-base">
            <CalendarIcon className="size-5" />
            {formatDate(new Date(), 'dd-mm-yyyy')}
          </span>
        </Heading>
      </div>
      {/* Overviews */}
      <OverViewList />
    </section>
  )
}
export default Dashboard
