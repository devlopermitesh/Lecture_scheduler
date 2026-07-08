import { asyncHandler } from '@/utils/asynchandler'
import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import { Role } from '@/generated/prisma/enums'
import { requireRole } from '@/utils/requireRole'
import { validateOrThrow } from '@/utils/valideschema'
import { createLectureSchema } from '@/schema/lecture.schema'
import { ConflictError, NotFoundError } from '@/utils/apierror'
/**
 * GET /api/lecture (Idempotent)
 * get all the lectures only Admin accessable
 */
export const GET = asyncHandler(async () => {
  //Admin only Access

  await requireRole([Role.ADMIN])

  const lectures = await prisma.lecture.findMany({
    include: {
      course: {
        select: {
          title: true,
        },
      },
      instructor: {
        select: {
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      date: 'desc',
    },
  })
  return NextResponse.json({ success: true, data: lectures }, { status: 200 })
})

/**
 * POST /api/lecture
 * create the lectures only Admin accessable
 */
export const POST = asyncHandler(async (req: NextRequest) => {
  //Admin only Access
  await requireRole([Role.ADMIN])
  const bodyData = await req.json()
  const data = validateOrThrow(createLectureSchema, bodyData)
  //check if instructor exist
  const Instructor = await prisma.user.findUnique({
    where: {
      id: data.instructorId,
    },
    select: {
      id: true,
    },
  })
  console.log('data', data)
  if (!Instructor || !Instructor.id) {
    throw new NotFoundError('Instructor does not exist anymore!')
  }

  //check if course exits
  const course = await prisma.course.findUnique({
    where: {
      id: data.courseId,
    },
    select: {
      id: true,
    },
  })

  if (!course || !course.id) {
    throw new NotFoundError('Course does not exist anymore!')
  }
  const startOfDay = new Date(data.date)
  startOfDay.setHours(0, 0, 0, 0)

  const endOfDay = new Date(data.date)
  endOfDay.setHours(23, 59, 59, 999)
  //find the lecture if instructure is already busy on same day
  const busylecture = await prisma.lecture.findFirst({
    where: {
      instructorId: Instructor?.id,
      date: {
        gte: startOfDay,
        lte: endOfDay,
      },
    },
  })
  if (busylecture) {
    throw new ConflictError('Instructor already assigned on this date')
  }
  const lectures = await prisma.lecture.create({
    data,
  })

  return NextResponse.json({ success: true, data: lectures }, { status: 200 })
})
