import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import CourseForm from './ components/CourseForm'

const CoursePage = async ({ params }: { params: { courseId: string } }) => {
  const value = await params
  if (value.courseId === 'new') {
    // Render create course form
    return <CourseForm initialData={null} />
  }

  const courseId = Number(params.courseId)

  if (!Number.isInteger(courseId) || courseId <= 0) {
    notFound()
  }

  const course = await prisma.course.findUnique({
    where: {
      id: courseId,
    },
  })

  if (!course) {
    notFound()
  }

  return <CourseForm initialData={course} />
}
export default CoursePage
