import { UnauthorizedError } from '@/utils/apierror'
import { asyncHandler } from '@/utils/asynchandler'
import { getSession } from '@/utils/getSession'
import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { Role } from '@/generated/prisma/enums'
import { requireRole } from '@/utils/requireRole'
/**
 * GET /api/Instructors (Idempotent)
 * get all the Instructors only Admin accessable
 */
export const GET = () =>
  asyncHandler(async () => {
    //Admin only Access
    await requireRole([Role.ADMIN])
    const instructors = await prisma.user.findMany({
      where: {
        role: 'INSTRUCTOR',
      },
    })

    return NextResponse.json({ success: true, data: instructors }, { status: 200 })
  })
