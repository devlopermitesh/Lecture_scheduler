import { Role } from '@/generated/prisma/enums'
import { asyncHandler } from '@/utils/asynchandler'
import { requireRole } from '@/utils/requireRole'
import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'
/**
 * GET /api/lecture (Idempotent)
 * get  the lecture only Instructor have
 */
export const GET = () =>
  asyncHandler(async () => {
    const session = await requireRole([Role.INSTRUCTOR, Role.ADMIN])

    const lectures = await prisma.lecture.findFirst({
      where: {
        instructorId: session.user.id,
      },
    })

    return NextResponse.json({ success: true, data: lectures }, { status: 200 })
  })
