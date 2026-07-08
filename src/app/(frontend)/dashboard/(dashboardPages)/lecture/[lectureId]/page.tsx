import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import LectureForm from './ components/LectureForm'

const LecturePage = async ({ params }: { params: { lectureId: string } }) => {
  const value = await params
  if (value.lectureId === 'new') {
    // Render create Lecture form
    return <LectureForm initialData={null} />
  }

  const lectureId = Number(params.lectureId)

  if (!Number.isInteger(lectureId) || lectureId <= 0) {
    notFound()
  }

  const lecture = await prisma.lecture.findUnique({
    where: {
      id: lectureId,
    },
  })

  if (!lecture) {
    notFound()
  }

  return <LectureForm initialData={lecture} />
}
export default LecturePage
