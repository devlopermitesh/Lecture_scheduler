import { PrismaClient } from '@prisma/client'
import { Role } from './generated/prisma/enums'

declare global {
  var prisma: PrismaClient | undefined
}
declare module 'next-auth' {
  interface User {
    role: Role
  }

  interface Session {
    user: {
      id: string
      role: Role
    } & DefaultSession['user']
  }
}
