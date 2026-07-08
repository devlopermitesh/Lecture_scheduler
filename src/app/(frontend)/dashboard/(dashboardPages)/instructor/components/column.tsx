'use client'

import { ColumnDef } from '@tanstack/react-table'
import Image from 'next/image'

export type Course = {
  name: string
  id: number
  email: string
}

export const columns: ColumnDef<Course>[] = [
  {
    accessorKey: 'name',
    header: 'Instructor Name',
  },
  {
    accessorKey: 'email',
    header: 'email',
  },
]
