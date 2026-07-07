import { Authoptions } from '@/src/app/api/auth/[...nextauth]/option'
import { getServerSession } from 'next-auth/next'

export async function getSession() {
  return await getServerSession(Authoptions)
}
