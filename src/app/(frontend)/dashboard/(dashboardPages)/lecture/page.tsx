'use client'
import { Button } from '@/components/ui/button'
import Heading from '@/components/ui/Heading'
import { Separator } from '@/components/ui/separator'
import { Plus } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import axios from 'axios'
import type { Lecture } from '@/generated/prisma/client'
import { DataTable } from '@/components/ui/data-table'
import { columns } from './components/column'
import DataTableSkeleton from '@/components/ui/DataTableSkeleton'
import { formatDate } from 'date-fns'
type LectureWithCourse = {
  id: number
  course: {
    title: string
  }
  instructor: {
    name: string
    email: string
  }
  date: Date
}

//  lient
const Lecture = () => {
  const pathname = usePathname()
  const [lectures, setLectures] = useState<
    {
      id: number
      course: string
      instructor: string
      instructoremail: string
      date: string
    }[]
  >([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get<{
          success: boolean
          data: LectureWithCourse[]
        }>('/api/lecture')

        if (response.data.success) {
          const lectures = response.data.data.map((entity) => ({
            id: entity.id,
            course: entity.course.title,
            instructor: entity.instructor.name,
            instructoremail: entity.instructor.email,
            date: formatDate(entity.date, 'yyyy-MM-dd'),
          }))
          setLectures(lectures)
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
        <Heading title="Lecture" description="Manage all your lectures">
          <Button asChild className="w-full sm:w-auto py-5">
            <Link href={`${pathname}/new`}>
              <Plus className="mr-2 h-6 w-6" />
              Add Lecture
            </Link>
          </Button>
        </Heading>
      </div>
      <Separator className="max-w-7xl mx-auto" />
      {/* render datatable  */}
      <div className="max-w-7xl mx-auto ">
        {loading ? <DataTableSkeleton /> : <DataTable columns={columns} data={lectures} />}
      </div>
    </section>
  )
}
export default Lecture
