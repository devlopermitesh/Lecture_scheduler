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
import { formatDate } from 'date-fns'
type LectureWithCourse = {
  id: number
  date: Date
  instructorId: number
  courseId: number

  course: {
    id: number
    title: string
  }
}

//  lient
const Instructor = () => {
  const session = useSession()

  const [lectures, setLectures] = useState<
    {
      id: number
      course: string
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
        }>(`/api/instructor/${session.data?.user.id}/lecture`)

        if (response.data.success) {
          const lectures = response.data.data.map((entity) => ({
            id: entity.id,
            course: entity.course.title,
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
  if (session.status === 'unauthenticated') {
    return redirect('/login')
  }
  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Heading title="Lecture" description="Take care of your lecture on time">
          <div></div>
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
export default Instructor
