import { z } from 'zod'

export const createCourseSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(10),
  level: z.number().int().min(1).max(5),
  image: z.string().url('invalid image URL '),
})

export type CreateCourseInput = z.infer<typeof createCourseSchema>
