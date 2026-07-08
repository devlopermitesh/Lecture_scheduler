'use client'

import { ColumnDef } from '@tanstack/react-table'

export type Lecture = {
  id: number
  course: string

  instructor: string
  instructoremail: string

  date: string
}

export const columns: ColumnDef<Lecture>[] = [
  {
    accessorKey: 'course',
    header: 'Course Name',
  },
  {
    accessorKey: 'instructor',
    header: 'Instructor',
  },

  {
    accessorKey: 'instructoremail',
    header: 'Instructor email',
  },
  {
    accessorKey: 'date',
    header: 'Date',
  },
]
