'use client'
import Heading from '@/components/ui/Heading'
import { Separator } from '@/components/ui/separator'
import { redirect, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { DataTable } from '@/components/ui/data-table'
import { columns } from './components/column'
import DataTableSkeleton from '@/components/ui/DataTableSkeleton'
import { useSession } from 'next-auth/react'

const Instructor = () => {
  const session = useSession()

  const [instructors, setInstructors] = useState<
    {
      name: string
      id: number
      email: string
    }[]
  >([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get<{
          success: boolean
          data: {
            name: string
            id: number
            email: string
          }[]
        }>(`/api/instructor`)

        if (response.data.success) {
          setInstructors(response.data.data)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [setInstructors])
  if (session.status === 'unauthenticated') {
    return redirect('/login')
  }
  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Heading title="Instructor" description="Our Instructor are Real Hero">
          <div></div>
        </Heading>
      </div>
      <Separator className="max-w-7xl mx-auto" />
      {/* render datatable  */}
      <div className="max-w-7xl mx-auto ">
        {loading ? <DataTableSkeleton /> : <DataTable columns={columns} data={instructors} />}
      </div>
    </section>
  )
}
export default Instructor
