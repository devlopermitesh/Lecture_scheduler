'use client'
import { Button } from '@/components/ui/button'
import Heading from '@/components/ui/Heading'
import { Separator } from '@/components/ui/separator'
import { Plus } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import axios from 'axios'
import type { Course } from '@/generated/prisma/client'
import { DataTable } from '@/components/ui/data-table'
import { columns } from './components/column'
import DataTableSkeleton from '@/components/ui/DataTableSkeleton'
//  lient
const Course = () => {
  const pathname = usePathname()
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get('/api/course')

        if (response.data.success) {
          setCourses(response.data.data)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])
  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Heading title="Courses" description="Manage all your courses">
          <Button asChild className="w-full sm:w-auto py-5">
            <Link href={`${pathname}/new`}>
              <Plus className="mr-2 h-6 w-6" />
              Add Course
            </Link>
          </Button>
        </Heading>
      </div>
      <Separator className="max-w-7xl mx-auto" />
      {/* render datatable  */}
      <div className="max-w-7xl mx-auto ">
        {loading ? <DataTableSkeleton /> : <DataTable columns={columns} data={courses} />}
      </div>
    </section>
  )
}
export default Course
