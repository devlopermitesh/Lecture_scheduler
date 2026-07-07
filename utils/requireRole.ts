import { getSession } from '@/utils/getSession'
import { UnauthorizedError } from '@/utils/apierror'
import { Role } from '@/generated/prisma/enums'

export async function requireRole(allowedRoles: Role[]) {
  const session = await getSession()
  if (!session) {
    throw new UnauthorizedError('Unauthorized request!')
  }

  if (!allowedRoles.includes(session.user.role)) {
    throw new UnauthorizedError(`Only ${allowedRoles.join(', ')} can access`)
  }

  return session
}
