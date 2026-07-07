import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function proxy(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })

  const publicPaths = ['/', '/login']
  const { pathname } = req.nextUrl
  const isPublicRoute = publicPaths.includes(pathname)

  // Not logged in, trying to hit a protected route
  if (!token && !isPublicRoute) {
    console.log('🚫 User not logged in → Redirecting to /login', pathname)
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Logged in user hitting a public-only route (e.g. /login) → send to their home
  if (token && isPublicRoute) {
    const redirectPath = token.role === 'ADMIN' ? '/dashboard' : '/lectures'
    return NextResponse.redirect(new URL(redirectPath, req.url))
  }

  // Only ADMIN can access /dashboard/*
  if (token && pathname.startsWith('/dashboard') && token.role !== 'ADMIN') {
    console.log('🚫 Non-admin tried to access dashboard →', pathname)
    return NextResponse.redirect(new URL('/lectures', req.url))
  }

  // Instructors restricted to /lectures/* only (block everything else protected)
  if (token && token.role === 'INSTRUCTOR' && !pathname.startsWith('/lectures') && !isPublicRoute) {
    console.log('🚫 Instructor tried to access restricted route →', pathname)
    return NextResponse.redirect(new URL('/lectures', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
}
