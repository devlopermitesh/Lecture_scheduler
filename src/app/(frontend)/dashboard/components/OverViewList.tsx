'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { Users, BookOpen, CalendarClock, CalendarCheck } from 'lucide-react'
import OverViewCard from './OverViewcard'

interface DashboardData {
  totalInstructors: number
  totalCourses: number
  totalLectures: number
  todayScheduledCount: number
}

export default function OverViewList() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const fetchDashboard = async () => {
      try {
        const response = await axios.get<{ success: boolean; data: DashboardData }>(
          '/api/dashboard'
        )

        if (isMounted && response.data.success) {
          setData(response.data.data)
        }
      } catch (error) {
        if (axios.isAxiosError(error)) {
          toast.error(error.response?.data?.error ?? 'Failed to load dashboard data.')
        } else {
          toast.error('Failed to load dashboard data.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchDashboard()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <OverViewCard
        title="Total Instructors"
        value={data?.totalInstructors ?? 0}
        icon={Users}
        description="Total Instructors"
        loading={loading}
      />

      <OverViewCard
        title="Total Courses"
        value={data?.totalCourses ?? 0}
        icon={BookOpen}
        loading={loading}
        description="Total Courses"
      />

      <OverViewCard
        title="Total Lectures"
        value={data?.totalLectures ?? 0}
        icon={CalendarClock}
        loading={loading}
        description="Total Lectures"
      />

      <OverViewCard
        title="Scheduled Today"
        value={data?.todayScheduledCount ?? 0}
        icon={CalendarCheck}
        loading={loading}
        description="Scheduled Today"
      />
    </div>
  )
}
