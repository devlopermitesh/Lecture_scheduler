import { Role } from '@/generated/prisma/enums'
import { asyncHandler } from '@/utils/asynchandler'
import { requireRole } from '@/utils/requireRole'
import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'
/**
 * GET /api/lecture (Idempotent)
 * get  all lectures for current instructore that  only that Instructor assisgend
 */
export const GET = asyncHandler(async () => {
  const session = await requireRole([Role.INSTRUCTOR, Role.ADMIN])

  const lectures = await prisma.lecture.findMany({
    where: {
      instructorId: session.user.id,
    },
    include: {
      course: {
        select: {
          id: true,
          title: true,
        },
      },
    },
  })

  return NextResponse.json({ success: true, data: lectures }, { status: 200 })
})
