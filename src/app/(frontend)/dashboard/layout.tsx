import DashboardHeader from './components/DashboardHeader'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="flex flex-1 flex-col">
      {/* Header */}
      <DashboardHeader />
      {children}
    </section>
  )
}
export default DashboardLayout
