import { z } from 'zod'

export const createLectureSchema = z.object({
  instructorId: z
    .number({
      error: (issue) =>
        issue.input === undefined ? 'Instructor is required' : 'Instructor must be a valid number',
    })
    .int('Instructor ID must be a whole number')
    .positive('Please select a valid instructor'),

  courseId: z
    .number({
      error: (issue) =>
        issue.input === undefined ? 'Course is required' : 'Course must be a valid number',
    })
    .int('Course ID must be a whole number')
    .positive('Please select a valid course'),

  date: z.coerce.date({
    error: (issue) =>
      issue.input === undefined ? 'Lecture date is required' : 'Please provide a valid date',
  }),
})

export type CreateLectureInput = z.output<typeof createLectureSchema>
