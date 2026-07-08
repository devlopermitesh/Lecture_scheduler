'use client'
import DashboardHeader from './components/DashboardHeader'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8 bg-neutral-100/15">
      {/* Header */}
      <DashboardHeader />

      {children}
    </section>
  )
}
export default DashboardLayout
