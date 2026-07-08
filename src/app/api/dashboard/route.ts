import { Role } from '@/generated/prisma/enums'
import { asyncHandler } from '@/utils/asynchandler'
import { requireRole } from '@/utils/requireRole'
import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

/**
 * GET /api/dashboard
 * return dashboard details - Admin only accessible
 */
export const GET = asyncHandler(async () => {
  // Admin only Access
  await requireRole([Role.ADMIN])

  // today date range
  const startOfDay = new Date()
  startOfDay.setHours(0, 0, 0, 0)

  const endOfDay = new Date()
  endOfDay.setHours(23, 59, 59, 999)

  const [instructorCount, courseCount, lectureCount, todayLectures] = await Promise.all([
    // total instructor count
    prisma.user.count({
      where: { role: Role.INSTRUCTOR },
    }),

    // total courses count
    prisma.course.count(),

    // total lectures count
    prisma.lecture.count(),

    // today's scheduled lectures
    prisma.lecture.findMany({
      where: {
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      include: {
        course: {
          select: { title: true },
        },
        instructor: {
          select: { name: true, email: true },
        },
      },
      orderBy: { date: 'asc' },
    }),
  ])

  const dashboard_data = {
    totalInstructors: instructorCount,
    totalCourses: courseCount,
    totalLectures: lectureCount,
    todayScheduled: todayLectures,
    todayScheduledCount: todayLectures.length,
  }

  return NextResponse.json({ success: true, data: dashboard_data }, { status: 200 })
})
