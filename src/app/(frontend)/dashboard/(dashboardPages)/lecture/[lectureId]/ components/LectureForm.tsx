'use client'

import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'
import axios from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

import { createLectureSchema, CreateLectureInput } from '@/schema/lecture.schema'
import { Course, User } from '@/generated/prisma/client'

import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { cn } from '@/lib/utils'
import z from 'zod'

interface LectureFormProps {
  initialData: CreateLectureInput | null
}

type CreateLectureFormInput = z.input<typeof createLectureSchema>

export default function LectureForm({ initialData }: LectureFormProps) {
  const router = useRouter()

  const [courses, setCourses] = useState<{ courseId: number; title: string }[]>([])
  const [instructors, setInstructors] = useState<{ instructorId: number; name: string }[]>([])

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get<{ success: boolean; data: Course[] }>('/api/course')
        if (response.data.success) {
          setCourses(
            response.data.data.map((entity) => ({
              courseId: entity.id,
              title: entity.title,
            }))
          )
        }
      } catch (error) {
        console.error('Error fetching courses:', error)
      }
    }

    const fetchInstructor = async () => {
      try {
        const response = await axios.get<{ success: boolean; data: User[] }>('/api/instructor')
        if (response.data.success) {
          setInstructors(
            response.data.data.map((entity) => ({
              instructorId: entity.id,
              name: entity.name,
            }))
          )
        }
      } catch (error) {
        console.error('Error fetching instructors:', error)
      }
    }

    fetchCourse()
    fetchInstructor()
  }, [])

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateLectureFormInput, any, CreateLectureInput>({
    resolver: zodResolver(createLectureSchema),
    defaultValues: {
      instructorId: initialData?.instructorId ?? undefined,
      courseId: initialData?.courseId ?? undefined,
      date: initialData?.date ?? undefined,
    },
  })

  const onSubmit = async (values: CreateLectureInput) => {
    try {
      if (initialData) {
        console.log('Update Lecture', values)
        return
      }

      const response = await axios.post('/api/lecture', values)
      console.log('Response', response)

      if (response.data.success) {
        toast.success('Lecture created successfully!')
        router.push('/dashboard/course')
        router.refresh()
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error ?? 'Something went wrong.')
      } else {
        toast.error('Something went wrong.')
        console.log('Error', error)
      }
    }
  }

  return (
    <div className="mx-auto w-full md:max-w-3xl">
      <div className="rounded-2xl border bg-background shadow-sm">
        <div className="border-b p-6">
          <h1 className="text-2xl font-bold">{initialData ? 'Edit Lecture' : 'Create Lecture'}</h1>
          <p className="mt-1 text-muted-foreground">Fill in the lecture information below.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 p-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Course Select */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Course</label>

              <Controller
                control={control}
                name="courseId"
                render={({ field }) => (
                  <Select
                    value={field.value ? String(field.value) : undefined}
                    onValueChange={(val) => field.onChange(Number(val))}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {courses.map((course) => (
                          <SelectItem key={course.courseId} value={String(course.courseId)}>
                            {course.title}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />

              {errors.courseId && (
                <p className="text-sm text-destructive">{errors.courseId.message}</p>
              )}
            </div>

            {/* Instructor Select */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Instructor</label>

              <Controller
                control={control}
                name="instructorId"
                render={({ field }) => (
                  <Select
                    value={field.value ? String(field.value) : undefined}
                    onValueChange={(val) => field.onChange(Number(val))}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an instructor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {instructors.map((instructor) => (
                          <SelectItem
                            key={instructor.instructorId}
                            value={String(instructor.instructorId)}
                          >
                            {instructor.name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />

              {errors.instructorId && (
                <p className="text-sm text-destructive">{errors.instructorId.message}</p>
              )}
            </div>
          </div>

          {/* Date Picker */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Lecture Date</label>

            <Controller
              control={control}
              name="date"
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        'w-full justify-start text-left font-normal md:w-[240px]',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {field.value ? format(field.value as Date, 'PPP') : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value as Date | undefined}
                      onSelect={(date) => field.onChange(date)}
                      autoFocus
                    />
                  </PopoverContent>
                </Popover>
              )}
            />

            {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
          </div>

          <div className="flex justify-end border-t pt-6 py-6">
            <Button type="submit" disabled={isSubmitting} className="w-full md:w-44">
              {isSubmitting ? 'Saving...' : initialData ? 'Update Lecture' : 'Create Lecture'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
