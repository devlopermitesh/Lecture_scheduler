'use client'

import { ColumnDef } from '@tanstack/react-table'
import Image from 'next/image'

export type Course = {
  id: number
  title: string
  description: string
  level: number
  image: string
}

export const columns: ColumnDef<Course>[] = [
  {
    accessorKey: 'image',
    header: 'Image',
    cell: ({ row }) => (
      <Image
        src={row.original.image}
        alt={row.original.title}
        width={60}
        height={60}
        className="rounded-md object-cover"
      />
    ),
  },
  {
    accessorKey: 'title',
    header: 'Title',
  },
  {
    accessorKey: 'description',
    header: 'Description',
    cell: ({ row }) => <p className="max-w-sm line-clamp-2">{row.original.description}</p>,
  },
  {
    accessorKey: 'level',
    header: 'Level',
  },
]
