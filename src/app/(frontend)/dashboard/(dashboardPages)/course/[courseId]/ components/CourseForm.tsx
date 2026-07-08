'use client'

import { useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ImagePlus } from 'lucide-react'
import { UploadResponse } from '@imagekit/next'

import { createCourseSchema, CreateCourseInput } from '@/schema/course.schema'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import FileUpload from '@/components/Provider/Fileupload'
import axios from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
interface CourseFormProps {
  initialData: CreateCourseInput | null
}

export default function CourseForm({ initialData }: CourseFormProps) {
  const router = useRouter()
  const imageInputRef = useRef<HTMLInputElement | null>(null)

  const [preview, setPreview] = useState(initialData?.image ?? '')

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateCourseInput>({
    resolver: zodResolver(createCourseSchema),
    defaultValues: {
      title: initialData?.title ?? '',
      description: initialData?.description ?? '',
      level: initialData?.level ?? 1,
      image: initialData?.image ?? '',
    },
  })

  const onSubmit = async (values: CreateCourseInput) => {
    try {
      if (initialData) {
        console.log('Update Course')
        return
      }

      const response = await axios.post('/api/course', values)

      if (response.data.success) {
        toast.success('Course created successfully!')
        router.push('/dashboard/course')
        router.refresh()
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? 'Something went wrong.')
      } else {
        toast.error('Something went wrong.')
      }
    }
  }

  return (
    <div className="mx-auto  w-full md:max-w-3xl  ">
      <div className="rounded-2xl border bg-background shadow-sm">
        <div className="border-b p-6">
          <h1 className="text-2xl font-bold">{initialData ? 'Edit Course' : 'Create Course'}</h1>

          <p className="mt-1 text-muted-foreground">Fill in the course information below.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 md:p-6">
          {/* Title + Level */}

          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Course Title</label>

              <Input placeholder="React Masterclass" {...register('title')} />

              {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Level</label>

              <Input
                type="number"
                min={1}
                max={5}
                {...register('level', {
                  valueAsNumber: true,
                })}
              />

              {errors.level && <p className="text-sm text-destructive">{errors.level.message}</p>}
            </div>
          </div>

          {/* Description */}

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>

            <Textarea rows={7} placeholder="Describe your course..." {...register('description')} />

            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>

          {/* Image Upload */}

          <Controller
            control={control}
            name="image"
            render={({ field }) => (
              <div className="space-y-3">
                <label className="text-sm font-medium">Course Thumbnail</label>

                <div
                  onClick={() => imageInputRef.current?.click()}
                  className="group relative flex h-72 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed bg-muted/40 transition hover:border-primary"
                >
                  {preview ? (
                    <>
                      <img
                        src={preview}
                        alt="Thumbnail"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                        <div className="rounded-lg bg-background px-4 py-2 font-medium shadow">
                          Change Image
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="rounded-full bg-primary/10 p-4">
                        <ImagePlus className="h-8 w-8 text-primary" />
                      </div>

                      <p className="mt-4 text-lg font-semibold">Upload Course Thumbnail</p>

                      <p className="mt-1 text-center text-sm text-muted-foreground">
                        Click anywhere to choose an image.
                      </p>
                    </div>
                  )}
                </div>

                <FileUpload
                  ref={imageInputRef}
                  fileType="image"
                  onProgress={() => {}}
                  onSuccess={(response: UploadResponse) => {
                    if (!response.url) return

                    setPreview(response.url)

                    field.onChange(response.url)
                  }}
                />

                {errors.image && <p className="text-sm text-destructive">{errors.image.message}</p>}
              </div>
            )}
          />

          <div className="flex justify-end border-t pt-6">
            <Button type="submit" disabled={isSubmitting} className="w-full md:w-44">
              {isSubmitting ? 'Saving...' : initialData ? 'Update Course' : 'Create Course'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
