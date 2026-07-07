import { z } from 'zod'

export const createLectureSchema = z.object({
  instructorId: z.number().int().positive(),
  courseId: z.number().int().positive(),
  date: z.coerce.date(),
})

export type CreateLectureInput = z.infer<typeof createLectureSchema>
