import { asyncHandler } from '@/utils/asynchandler'
import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import { Role } from '@/generated/prisma/enums'
import { createCourseSchema } from '@/schema/course.schema'
import { validateOrThrow } from '@/utils/valideschema'
import { requireRole } from '@/utils/requireRole'

/**
 * POST /api/course
 * create new course - Admin only accessible
 */
export const POST = asyncHandler(async (req: NextRequest) => {
  // Admin only Access
  await requireRole([Role.ADMIN])
  const bodyData = await req.json()
  const data = validateOrThrow(createCourseSchema, bodyData)
  const course = await prisma.course.create({
    data,
  })
  return NextResponse.json({ success: true, data: course }, { status: 200 })
})

/**
 * GET /api/course
 * return getAll courses - Admin only accessible
 */
export const GET = asyncHandler(async () => {
  // Admin only Access
  await requireRole([Role.ADMIN])
  const courses = await prisma.course.findMany({
    select: {
      id: true,
      title: true,
      description: true,
      image: true,
      level: true,
    },
  })
  console.log('Courses', courses)
  return NextResponse.json({ success: true, data: courses }, { status: 200 })
})
