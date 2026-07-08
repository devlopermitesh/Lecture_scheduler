import { NextRequest, NextResponse } from 'next/server'
import { ApiError } from './apierror'

type RouteContext<T extends Record<string, string> = Record<string, string>> = {
  params: Promise<T>
}

type AsyncRouteHandler<T extends Record<string, string> = Record<string, string>> = (
  req: NextRequest,
  context?: { params: T }
) => Promise<NextResponse>

/**
 * SELF api error handling with try catch and fixed response
 * @param fn (req,context.params)
 * @returns
 */
export const asyncHandler = <T extends Record<string, string> = Record<string, string>>(
  fn: AsyncRouteHandler<T>
) => {
  return async (req: NextRequest, context: RouteContext<T>): Promise<NextResponse> => {
    try {
      const params = await context.params
      return await fn(req, { params })
    } catch (error) {
      console.error('Route handler error:', error)

      if (error instanceof ApiError) {
        return NextResponse.json(
          {
            success: false,
            error: error.message,
          },
          { status: error.statusCode }
        )
      }

      return NextResponse.json(
        {
          success: false,
          error: 'An unexpected error occurred',
        },
        { status: 500 }
      )
    }
  }
}
