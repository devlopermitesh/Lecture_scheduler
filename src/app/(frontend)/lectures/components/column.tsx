'use client'

import { ColumnDef } from '@tanstack/react-table'
import Image from 'next/image'

export type Course = {
  id: number
  course: string
  date: string
}

export const columns: ColumnDef<Course>[] = [
  {
    accessorKey: 'course',
    header: 'course',
  },
  {
    accessorKey: 'date',
    header: 'date',
  },
]
