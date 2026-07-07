import { BadRequestError, NotFoundError } from '@/utils/apierror'
import { asyncHandler } from '@/utils/asynchandler'
import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
/**
 * GET
 * Get one instructor with Query (name*) of Instructor
 */
export const GET = asyncHandler(async (req: NextRequest) => {
  //Admin Access Only
  const searchParams = req.nextUrl.searchParams
  const username = searchParams.get('name')
  if (!username) {
    throw new BadRequestError('Missing `name` Parameter')
  }
  const instructor = await prisma.user.findFirst({
    where: {
      name: username,
    },
  })
  if (!instructor) {
    throw new NotFoundError('Instructor not found')
  }
  return NextResponse.json({ success: true, data: instructor }, { status: 200 })
})
